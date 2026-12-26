import { notFound } from 'next/navigation';
import ProductClient from './ProductClient.jsx';
import cloudCatalog from '../../../data/products_cloudinary.json';
import localCatalog from '../../../data/products_data.json';
import { PRODUCT_SEO_CONTENT, SITE_URL } from '../../../src/config/seoContent.js';
import {
  absoluteUrl,
  buildBilingualAlternates,
  buildReviewSchemaFields,
  fetchPublishedReviewsSummary,
  optimizeCloudinaryUrl
} from '../../../src/utils/seoHelpers.js';

export const revalidate = 300;

const STATIC_CATALOG = cloudCatalog.length ? cloudCatalog : localCatalog;

const ARABIC_COUNTERPARTS = {
  'spc-flooring': '/ar/spc-flooring-dubai',
  'lvt-flooring': '/ar/lvt-flooring-dubai'
};

const UAE_AREA_SERVED = [
  { '@type': 'City', name: 'Dubai' },
  { '@type': 'City', name: 'Abu Dhabi' },
  { '@type': 'City', name: 'Sharjah' },
  { '@type': 'City', name: 'Ajman' },
  { '@type': 'Country', name: 'United Arab Emirates' }
];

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
  const rawOg = product.thumbnail || product.images?.[0] || '/assets/business-card-cream.jpeg';
  const ogImage = optimizeCloudinaryUrl(absoluteUrl(rawOg, SITE_URL), 1200);
  const arPath = ARABIC_COUNTERPARTS[product.slug];
  const canonicalUrl = `${SITE_URL}/product/${product.slug}`;

  return {
    title,
    description,
    alternates: arPath
      ? buildBilingualAlternates({
          canonicalPath: `/product/${product.slug}`,
          enPath: `/product/${product.slug}`,
          arPath,
          siteUrl: SITE_URL
        })
      : { canonical: canonicalUrl },
    openGraph: {
      siteName: 'Classical Decor ID',
      title,
      description,
      url: canonicalUrl,
      type: 'website',
      locale: 'en_AE',
      ...(arPath ? { alternateLocale: ['ar_AE'] } : {}),
      images: [{ url: ogImage, alt: seoCopy?.h1 || product.name }]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage]
    }
  };
}

export default async function ProductRoute({ params }) {
  const { slug } = await params;
  const [product, reviewsSummary] = await Promise.all([
    fetchProduct(slug),
    fetchPublishedReviewsSummary(SITE_URL)
  ]);

  if (!product) {
    notFound();
  }

  const seoCopy = PRODUCT_SEO_CONTENT[product.slug] || null;
  const pageUrl = `${SITE_URL}/product/${product.slug}`;
  const isFlooringPillar = product.slug === 'spc-flooring' || product.slug === 'lvt-flooring';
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
    },
    ...(Array.isArray(product.specifications?.features)
      ? product.specifications.features.map(feat => ({
          '@type': 'PropertyValue',
          name: 'Key Feature',
          value: feat
        }))
      : []),
    {
      '@type': 'PropertyValue',
      name: 'Availability',
      value: product.inStock ? 'In Stock (UAE Warehouse)' : 'Made to Order'
    },
    {
      '@type': 'PropertyValue',
      name: 'Delivery Coverage',
      value: 'Dubai, Abu Dhabi, Sharjah, Ajman & UAE'
    }
  ].filter(Boolean);

  // Only emit aggregateRating/review when real published reviews exist (never fabricate ratings).
  const reviewFields = buildReviewSchemaFields(reviewsSummary);

  // Quote-only B2B product schema: omit offers rather than emitting an invalid or fake price.
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${pageUrl}#product`,
    name: product.name,
    description: seoCopy?.lead || product.description,
    image: product.images?.length ? product.images : product.thumbnail ? [product.thumbnail] : undefined,
    sku: product.sku || product.id,
    category: product.categoryName || undefined,
    material: product.specifications?.material || undefined,
    inLanguage: 'en-AE',
    brand: { '@type': 'Brand', name: 'Classical Decor ID' },
    manufacturer: { '@id': `${SITE_URL}/#organization` },
    url: pageUrl,
    ...(isFlooringPillar
      ? {
          isRelatedTo: `${SITE_URL}/product/${product.slug === 'spc-flooring' ? 'lvt-flooring' : 'spc-flooring'}#product`,
          audience: {
            '@type': 'PeopleAudience',
            audienceType: 'Interior designers, fit-out contractors, developers & villa owners in UAE'
          }
        }
      : {}),
    additionalProperty: additionalProperties.length ? additionalProperties : undefined,
    ...reviewFields
  };

  // Service schema carries areaServed: UAE cleanly per Schema.org vocabulary.
  const supplyServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${product.name} Supply & Sample Dispatch in Dubai & UAE`,
    serviceType: product.categoryName || 'Architectural Material Supply',
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: UAE_AREA_SERVED,
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: pageUrl,
      servicePhone: '+971543532585'
    },
    inLanguage: 'en-AE'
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
        item: pageUrl
      }
    ]
  };

  const faqSchema = seoCopy?.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'en-AE',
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(supplyServiceSchema) }}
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
      <ProductClient initialProduct={product} slug={product.slug} reviewsSummary={reviewsSummary} />
    </>
  );
}
