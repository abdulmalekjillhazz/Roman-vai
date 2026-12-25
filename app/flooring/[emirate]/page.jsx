import { notFound } from 'next/navigation';
import EmirateClient from './EmirateClient.jsx';
import { EMIRATE_PAGES, SITE_URL } from '../../../src/config/flooringCluster.js';

export function generateStaticParams() {
  return Object.keys(EMIRATE_PAGES).map(emirate => ({ emirate }));
}

export async function generateMetadata({ params }) {
  const { emirate } = await params;
  const data = EMIRATE_PAGES[emirate];
  if (!data) {
    return { title: 'Location Not Found | Classical Decor ID', robots: { index: false, follow: false } };
  }
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical: `${SITE_URL}/flooring/${data.slug}` },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url: `${SITE_URL}/flooring/${data.slug}`,
      images: ['/assets/business-card-cream.jpeg']
    },
    twitter: { card: 'summary_large_image' }
  };
}

export default async function EmirateFlooringRoute({ params }) {
  const { emirate } = await params;
  const data = EMIRATE_PAGES[emirate];
  if (!data) notFound();

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Flooring', item: `${SITE_URL}/category/flooring-products` },
      { '@type': 'ListItem', position: 3, name: data.name, item: `${SITE_URL}/flooring/${data.slug}` }
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <EmirateClient emirate={data} />
    </>
  );
}
