import { notFound } from 'next/navigation';
import GuideDetailClient from './GuideDetailClient.jsx';
import { FLOOR_GUIDES, SITE_URL } from '../../../src/config/flooringCluster.js';

export function generateStaticParams() {
  return FLOOR_GUIDES.map(g => ({ slug: g.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = FLOOR_GUIDES.find(g => g.slug === slug);
  if (!guide) {
    return { title: 'Guide Not Found | Classical Decor ID', robots: { index: false, follow: false } };
  }
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: { canonical: `${SITE_URL}/guides/${guide.slug}` },
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      url: `${SITE_URL}/guides/${guide.slug}`,
      type: 'article',
      images: [guide.heroImage]
    },
    twitter: { card: 'summary_large_image' }
  };
}

export default async function GuideRoute({ params }) {
  const { slug } = await params;
  const guide = FLOOR_GUIDES.find(g => g.slug === slug);
  if (!guide) notFound();

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.metaDescription,
    image: [guide.heroImage],
    mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
    author: { '@type': 'Organization', name: 'Classical Decor ID', url: SITE_URL },
    publisher: {
      '@type': 'Organization',
      name: 'Classical Decor ID',
      url: SITE_URL,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png` }
    }
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Flooring Guides', item: `${SITE_URL}/guides` },
      { '@type': 'ListItem', position: 3, name: guide.title, item: `${SITE_URL}/guides/${guide.slug}` }
    ]
  };

  const faqSchema = guide.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map(item => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer }
        }))
      }
    : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
      <GuideDetailClient guide={guide} />
    </>
  );
}
