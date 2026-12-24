import ServicesClient from './ServicesClient.jsx';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://classicaldecorid.com';

export const metadata = {
  title: 'Architectural & Flooring Services Dubai | Classical Decor ID',
  description: 'SPC & LVT flooring guidance, complimentary sample box delivery, wall finish supply, and tailored project quotes across Dubai and the UAE.',
  alternates: { canonical: `${SITE_URL}/services` },
  openGraph: {
    title: 'Architectural & Flooring Services Dubai | Classical Decor ID',
    description: 'SPC & LVT flooring guidance, complimentary sample box delivery, wall finish supply, and tailored project quotes across Dubai and the UAE.',
    url: `${SITE_URL}/services`,
    images: ['/assets/business-card-cream.jpeg']
  },
  twitter: {
    card: 'summary_large_image'
  }
};

async function fetchServices() {
  try {
    const res = await fetch(`${SITE_URL}/api/services?published=true`, { next: { revalidate: 300 } });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function ServicesPage() {
  const services = await fetchServices();
  return <ServicesClient services={Array.isArray(services) ? services : []} />;
}
