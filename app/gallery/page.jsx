import GalleryClient from './GalleryClient.jsx';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://classicaldecorid.com';

export const metadata = {
  title: 'Architectural Material Gallery | SPC, LVT & Stone Finishes Dubai',
  description:
    'Browse real textures and finishes across SPC flooring, LVT tiles, flexible stone, PU rock panels, and WPC fluted walls. Request free physical samples across Dubai & UAE.',
  alternates: {
    canonical: `${SITE_URL}/gallery`
  },
  openGraph: {
    title: 'Architectural Material Gallery | Classical Decor ID Dubai',
    description:
      'Browse real textures and finishes across SPC flooring, LVT tiles, flexible stone, PU rock panels, and WPC fluted walls.',
    url: `${SITE_URL}/gallery`,
    images: ['/assets/business-card-cream.jpeg']
  }
};

export default function GalleryRoute() {
  return <GalleryClient />;
}
