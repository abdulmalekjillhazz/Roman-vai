import { notFound } from 'next/navigation';
import ProductClient from './ProductClient.jsx';
import cloudCatalog from '../../../data/products_cloudinary.json';
import localCatalog from '../../../data/products_data.json';
import { PRODUCT_SEO_CONTENT, SITE_URL } from '../../../src/config/seoContent.js';

export const revalidate = 300;

const STATIC_CATALOG = cloudCatalog.length ? cloudCatalog : localCatalog;

async function fetchProduct(slug) {
  try {
    const res = await fetch(`${SITE_URL}/api/products/${encodeURIComponent(slug)}`, {
      next: { revalidate: 300 }
    });
    if (res.ok) {
      const data = await res.json();
      if (data?.name && data?.slug) return data;
    }
    if (res.status === 404) return null;
  } catch {
    // Fall back to bundled catalog so crawlers and visitors always receive complete SSR HTML
  }
  return STATIC_CATALOG.find(item => item.slug === slug || item.id === slug) || null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await fetchProduct(slug);
  if (!product) {
    return {
      title: 'Product Not Found | Classical Decor ID',
      robots: { index: false, follow: false }
    };
  }
  const seoCopy = PRODUCT_SEO_CONTENT[product.slug];
  const title = product.seoTitle || seoCopy?.metaTitle || `${product.name} in Dubai, UAE | Classical Decor ID`;
  const description =
    product.seoDescription ||
    seoCopy?.metaDescription ||
    `${product.description?.slice(0, 130) || product.name}. Contact Classical Decor ID in Dubai for free samples and a tailored quote.`;
  const ogImage = product.thumbnail || product.images?.[0] || '/assets/business-card-cream.jpeg';
  const arAlternate =
    product.slug === 'spc-flooring'
      ? `${SITE_URL}/ar/spc-flooring-dubai`
      : product.slug === 'lvt-flooring'
      ? `${SITE_URL}/ar/lvt-flooring-dubai`
      : null;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/product/${product.slug}`,
      ...(arAlternate
        ? {
            languages: {
              'en-AE': `${SITE_URL}/product/${product.slug}`,
              'ar-AE': arAlternate
            }
          }
        : {})
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/product/${product.slug}`,
      type: 'website',
      images: [ogImage]
    },
    twitter: { card: 'summary_large_image' }
  };
}

export default async function ProductRoute({ params }) {
  const { slug } = await params;
  const product = await fetchProduct(slug);

  if (!product) {
    notFound();
  }

  const seoCopy = PRODUCT_SEO_CONTENT[product.slug] || null;
  const additionalProperties = [
    product.specifications?.thickness && {
      '@type': 'PropertyValue',
      name: 'Thickness',
      value: product.specifications.thickness
    },
    product.specifications?.dimensions && {
      '@type': 'PropertyValue',
      name: 'Dimensions',
      value: product.specifications.dimensions
    },
    product.specifications?.material && {
      '@type': 'PropertyValue',
      name: 'Material',
      value: product.specifications.material
    }
  ].filter(Boolean);

  // Quote-only B2B product schema: omit offers rather than emitting an invalid or fake price.
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: seoCopy?.lead || product.description,
    image: product.images?.length ? product.images : product.thumbnail ? [product.thumbnail] : undefined,
    sku: product.sku || product.id,
    category: product.categoryName || undefined,
    material: product.specifications?.material || undefined,
    brand: { '@type': 'Brand', name: 'Classical Decor ID' },
    url: `${SITE_URL}/product/${product.slug}`,
    additionalProperty: additionalProperties.length ? additionalProperties : undefined
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: product.categoryName || 'Materials',
        item: `${SITE_URL}/category/${product.category || 'flooring-products'}`
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.name,
        item: `${SITE_URL}/product/${product.slug}`
      }
    ]
  };

  const faqSchema = seoCopy?.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: seoCopy.faqs.map(item => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer
          }
        }))
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <ProductClient initialProduct={product} slug={product.slug} />
    </>
  );
}
