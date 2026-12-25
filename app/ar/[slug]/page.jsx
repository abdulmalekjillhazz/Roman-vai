import { notFound } from 'next/navigation';
import ArabicFlooringClient from './ArabicFlooringClient.jsx';
import { ARABIC_LANDING_PAGES, SITE_URL } from '../../../src/config/flooringCluster.js';

export function generateStaticParams() {
  return Object.keys(ARABIC_LANDING_PAGES).map(slug => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = ARABIC_LANDING_PAGES[slug];
  if (!data) {
    return { title: 'Page Not Found | Classical Decor ID', robots: { index: false, follow: false } };
  }
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: {
      canonical: `${SITE_URL}/ar/${data.slug}`,
      languages: {
        'ar-AE': `${SITE_URL}/ar/${data.slug}`,
        'en-AE': `${SITE_URL}${data.alternateEn}`
      }
    },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url: `${SITE_URL}/ar/${data.slug}`,
      locale: 'ar_AE',
      images: [data.heroImage]
    },
    twitter: { card: 'summary_large_image' }
  };
}

export default async function ArabicLandingRoute({ params }) {
  const { slug } = await params;
  const data = ARABIC_LANDING_PAGES[slug];
  if (!data) notFound();

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faqs.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a }
    }))
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ArabicFlooringClient data={data} />
    </>
  );
}
