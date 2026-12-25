import GuidesIndexClient from './GuidesIndexClient.jsx';
import { SITE_URL } from '../../src/config/flooringCluster.js';

export const metadata = {
  title: 'SPC & LVT Flooring Guides Dubai & UAE | Classical Decor ID',
  description:
    'Practical UAE flooring guides: SPC vs LVT, installing click-lock planks over tiles, commercial LVT types, and what shapes your project quotation.',
  alternates: { canonical: `${SITE_URL}/guides` },
  openGraph: {
    title: 'SPC & LVT Flooring Guides Dubai & UAE | Classical Decor ID',
    description:
      'Practical UAE flooring guides: SPC vs LVT, installing click-lock planks over tiles, commercial LVT types, and what shapes your project quotation.',
    url: `${SITE_URL}/guides`,
    images: ['/assets/business-card-cream.jpeg']
  },
  twitter: { card: 'summary_large_image' }
};

export default function GuidesPage() {
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Flooring Guides', item: `${SITE_URL}/guides` }
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <GuidesIndexClient />
    </>
  );
}
