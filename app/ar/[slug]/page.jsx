import { notFound } from 'next/navigation';
import ArabicFlooringClient from './ArabicFlooringClient.jsx';
import { ARABIC_LANDING_PAGES, SITE_URL } from '../../../src/config/flooringCluster.js';
import {
  buildBilingualAlternates,
  buildReviewSchemaFields,
  fetchPublishedReviewsSummary,
  optimizeCloudinaryUrl
} from '../../../src/utils/seoHelpers.js';

export const revalidate = 300;

export function generateStaticParams() {
  return Object.keys(ARABIC_LANDING_PAGES).map(slug => ({ slug }));
}

const UAE_AREA_SERVED = [
  { '@type': 'City', name: 'Dubai' },
  { '@type': 'City', name: 'Abu Dhabi' },
  { '@type': 'City', name: 'Sharjah' },
  { '@type': 'City', name: 'Ajman' },
  { '@type': 'Country', name: 'United Arab Emirates' }
];

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = ARABIC_LANDING_PAGES[slug];
  if (!data) {
    return { title: 'Page Not Found | Classical Decor ID', robots: { index: false, follow: false } };
  }
  const canonicalUrl = `${SITE_URL}/ar/${data.slug}`;
  const ogImage = optimizeCloudinaryUrl(data.heroImage, 1200);

  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: buildBilingualAlternates({
      canonicalPath: `/ar/${data.slug}`,
      enPath: data.alternateEn,
      arPath: `/ar/${data.slug}`,
      siteUrl: SITE_URL
    }),
    openGraph: {
      siteName: 'Classical Decor ID',
      title: data.metaTitle,
      description: data.metaDescription,
      url: canonicalUrl,
      type: 'website',
      locale: 'ar_AE',
      alternateLocale: ['en_AE'],
      images: [{ url: ogImage, alt: data.heroAlt }]
    },
    twitter: {
      card: 'summary_large_image',
      title: data.metaTitle,
      description: data.metaDescription,
      images: [ogImage]
    }
  };
}

export default async function ArabicLandingRoute({ params }) {
  const { slug } = await params;
  const data = ARABIC_LANDING_PAGES[slug];
  if (!data) notFound();

  const reviewsSummary = await fetchPublishedReviewsSummary(SITE_URL);
  const pageUrl = `${SITE_URL}/ar/${data.slug}`;
  const isSpc = data.slug.includes('spc');
  const reviewFields = buildReviewSchemaFields(reviewsSummary);

  // Quote-only B2B product schema: omit offers rather than emitting an invalid or fake price.
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${pageUrl}#product`,
    name: data.productName || data.h1,
    description: data.lead,
    image: [data.heroImage],
    sku: data.sku || data.slug,
    category: 'الأرضيات — Flooring',
    inLanguage: 'ar-AE',
    brand: { '@type': 'Brand', name: 'Classical Decor ID' },
    manufacturer: { '@id': `${SITE_URL}/#organization` },
    url: pageUrl,
    isRelatedTo: `${SITE_URL}/ar/${isSpc ? 'lvt-flooring-dubai' : 'spc-flooring-dubai'}#product`,
    additionalProperty: (data.specs || []).map(spec => ({
      '@type': 'PropertyValue',
      name: spec.label,
      value: spec.value
    })),
    ...reviewFields
  };

  const supplyServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${data.productName || data.h1} — توريد وعينات داخل الإمارات`,
    serviceType: 'توريد الأرضيات المعمارية',
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: UAE_AREA_SERVED,
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: pageUrl,
      servicePhone: '+971543532585'
    },
    inLanguage: 'ar-AE'
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'الأرضيات', item: `${SITE_URL}/category/flooring-products` },
      { '@type': 'ListItem', position: 3, name: data.h1, item: pageUrl }
    ]
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'ar-AE',
    mainEntity: data.faqs.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a }
    }))
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(supplyServiceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ArabicFlooringClient data={data} reviewsSummary={reviewsSummary} />
    </>
  );
}
