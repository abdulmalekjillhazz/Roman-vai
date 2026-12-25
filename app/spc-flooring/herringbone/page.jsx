import HerringboneClient from './HerringboneClient.jsx';
import { HERRINGBONE_SPC_CONTENT, SITE_URL } from '../../../src/config/flooringCluster.js';

export const metadata = {
  title: HERRINGBONE_SPC_CONTENT.metaTitle,
  description: HERRINGBONE_SPC_CONTENT.metaDescription,
  alternates: { canonical: `${SITE_URL}/spc-flooring/herringbone` },
  openGraph: {
    title: HERRINGBONE_SPC_CONTENT.metaTitle,
    description: HERRINGBONE_SPC_CONTENT.metaDescription,
    url: `${SITE_URL}/spc-flooring/herringbone`,
    images: [HERRINGBONE_SPC_CONTENT.heroImage]
  },
  twitter: { card: 'summary_large_image' }
};

export default function HerringboneSpcPage() {
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'SPC Flooring', item: `${SITE_URL}/product/spc-flooring` },
      { '@type': 'ListItem', position: 3, name: 'Herringbone SPC Flooring', item: `${SITE_URL}/spc-flooring/herringbone` }
    ]
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HERRINGBONE_SPC_CONTENT.faqs.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer }
    }))
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <HerringboneClient />
    </>
  );
}
