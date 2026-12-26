import '../src/index.css';

const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://classicaldecorid.com/#organization',
  name: 'Classical Decor ID',
  alternateName: 'classicaldecorid',
  slogan: 'DESIGN • DECOR • PERFECT',
  url: 'https://classicaldecorid.com',
  logo: 'https://classicaldecorid.com/icon-512.png',
  image: 'https://classicaldecorid.com/assets/business-card-cream.jpeg',
  telephone: '+971543532585',
  email: 'contact@classicaldecorid.com',
  currenciesAccepted: 'AED',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dubai',
    addressRegion: 'Dubai',
    addressCountry: 'AE'
  },
  areaServed: [
    { '@type': 'City', name: 'Dubai' },
    { '@type': 'City', name: 'Sharjah' },
    { '@type': 'City', name: 'Abu Dhabi' },
    { '@type': 'City', name: 'Ajman' },
    { '@type': 'Country', name: 'United Arab Emirates' }
  ],
  sameAs: [
    'https://www.instagram.com/classicaldecorid',
    'https://www.facebook.com/classicaldecorid',
    'https://www.linkedin.com/company/classicaldecorid'
  ],
  openingHours: 'Sa-Th 09:00-18:00',
  description:
    'Dubai-based supplier of SPC rigid core flooring, LVT luxury vinyl tiles, flexible stone veneers, PU stone, WPC wall panels, and acoustic slat louvers across the UAE. Contact us for complimentary samples and custom project quotes.'
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#FAF6EE'
};

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://classicaldecorid.com'),
  title: 'Classical Decor ID | SPC & LVT Flooring and Interior Materials in Dubai',
  description:
    'Dubai supplier of waterproof SPC flooring, LVT vinyl tiles, flexible stone & WPC wall panels across the UAE. Request free samples and a tailored quote.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' }
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png'
  },
  openGraph: {
    siteName: 'classicaldecorid',
    title: 'Classical Decor ID | Luxury Architectural Materials Dubai',
    description:
      'DESIGN • DECOR • PERFECT. Premium architectural surfaces across UAE. Call or WhatsApp +971 543 532 585.',
    type: 'website',
    url: 'https://classicaldecorid.com',
    images: ['/assets/business-card-cream.jpeg']
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=JetBrains+Mono:wght@500&family=Outfit:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="overflow-x-hidden bg-brand-cream text-brand-charcoal antialiased selection:bg-brand-gold selection:text-brand-charcoal">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
