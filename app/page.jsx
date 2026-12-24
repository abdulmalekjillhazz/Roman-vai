import HomeClient from './HomeClient.jsx';
import { SHARED_SERVICE_FAQS, SITE_URL } from '../src/config/seoContent.js';

export const metadata = {
  title: 'Classical Decor ID | SPC & LVT Flooring and Interior Materials in Dubai',
  description:
    'Dubai supplier of waterproof SPC flooring, commercial LVT tiles, flexible stone, PU stone, and WPC wall panels across the UAE. Request free sample boxes and a tailored quote.',
  alternates: {
    canonical: `${SITE_URL}/`
  },
  openGraph: {
    siteName: 'Classical Decor ID',
    title: 'Classical Decor ID | SPC & LVT Flooring and Architectural Materials Dubai',
    description:
      'Waterproof SPC flooring, LVT luxury vinyl tiles, flexible stone, and wall finishes across Dubai & UAE. Reach us on WhatsApp or contact@classicaldecorid.com for samples and quotes.',
    type: 'website',
    url: `${SITE_URL}/`,
    images: ['/assets/business-card-cream.jpeg']
  }
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: SHARED_SERVICE_FAQS.map(item => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer
    }
  }))
};

export default function HomeRoute() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HomeClient />
    </>
  );
}
