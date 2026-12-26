import { NextResponse } from 'next/server';
import cloudCatalog from '../../data/products_cloudinary.json';
import localCatalog from '../../data/products_data.json';
import { ARABIC_LANDING_PAGES, EMIRATE_PAGES, FLOOR_GUIDES } from '../../src/config/flooringCluster.js';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://classicaldecorid.com';

const BILINGUAL_PAIRS = {
  'product/spc-flooring': { en: 'product/spc-flooring', ar: 'ar/spc-flooring-dubai' },
  'ar/spc-flooring-dubai': { en: 'product/spc-flooring', ar: 'ar/spc-flooring-dubai' },
  'product/lvt-flooring': { en: 'product/lvt-flooring', ar: 'ar/lvt-flooring-dubai' },
  'ar/lvt-flooring-dubai': { en: 'product/lvt-flooring', ar: 'ar/lvt-flooring-dubai' }
};

function formatLastmod(value, fallbackDate) {
  if (!value) return fallbackDate;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? fallbackDate : date.toISOString().split('T')[0];
}

export async function GET() {
  let items = cloudCatalog.length ? cloudCatalog : localCatalog;
  let services = [];
  let projects = [];
  const today = new Date().toISOString().split('T')[0];

  try {
    const res = await fetch(`${SITE_URL}/api/products?limit=200`, { next: { revalidate: 300 } });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        items = data;
      }
    }
  } catch {
    // Gracefully fall back to bundled JSON catalog
  }

  try {
    const sRes = await fetch(`${SITE_URL}/api/services?published=true`, { next: { revalidate: 300 } });
    if (sRes.ok) {
      const sData = await sRes.json();
      if (Array.isArray(sData)) {
        services = sData;
      }
    }
  } catch {
    // Silently continue if services API is temporarily unreachable
  }

  try {
    const pRes = await fetch(`${SITE_URL}/api/projects?published=true`, { next: { revalidate: 300 } });
    if (pRes.ok) {
      const pData = await pRes.json();
      if (Array.isArray(pData)) {
        projects = pData;
      }
    }
  } catch {
    // Silently continue if projects API is temporarily unreachable
  }

  const categories = [...new Set(items.map(p => p.category).filter(Boolean))];

  const staticPages = [
    { url: '', priority: '1.0', changefreq: 'daily' },
    { url: 'spc-flooring/herringbone', priority: '0.9', changefreq: 'weekly' },
    { url: 'guides', priority: '0.85', changefreq: 'weekly' },
    { url: 'gallery', priority: '0.9', changefreq: 'daily' },
    { url: 'services', priority: '0.8', changefreq: 'weekly' },
    { url: 'projects', priority: '0.8', changefreq: 'weekly' }
  ];

  const guidePages = FLOOR_GUIDES.map(g => ({
    url: `guides/${g.slug}`,
    priority: '0.8',
    changefreq: 'monthly'
  }));

  const emiratePages = Object.keys(EMIRATE_PAGES).map(em => ({
    url: `flooring/${em}`,
    priority: '0.8',
    changefreq: 'monthly'
  }));

  const arabicPages = Object.keys(ARABIC_LANDING_PAGES).map(slug => ({
    url: `ar/${slug}`,
    priority: '0.9',
    changefreq: 'weekly'
  }));

  const categoryPages = categories.map(cat => ({
    url: `category/${cat}`,
    priority: '0.8',
    changefreq: 'weekly'
  }));

  const productPages = items.map(prod => {
    const slug = prod.slug || prod.id;
    const isFlagship = slug === 'spc-flooring' || slug === 'lvt-flooring';
    return {
      url: `product/${slug}`,
      priority: isFlagship ? '0.95' : '0.7',
      changefreq: 'weekly',
      lastmod: formatLastmod(prod.updatedAt, today)
    };
  });

  const servicePages = services.map(svc => ({
    url: `services/${svc.slug}`,
    priority: '0.7',
    changefreq: 'weekly',
    lastmod: formatLastmod(svc.updatedAt, today)
  }));

  const projectPages = projects.map(proj => ({
    url: `projects/${proj.slug}`,
    priority: '0.7',
    changefreq: 'weekly',
    lastmod: formatLastmod(proj.updatedAt, today)
  }));

  const allUrls = [
    ...staticPages,
    ...categoryPages,
    ...productPages,
    ...guidePages,
    ...emiratePages,
    ...arabicPages,
    ...servicePages,
    ...projectPages
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${allUrls
  .map(page => {
    const pair = BILINGUAL_PAIRS[page.url];
    const xhtmlLinks = pair
      ? `
    <xhtml:link rel="alternate" hreflang="en-AE" href="${SITE_URL}/${pair.en}" />
    <xhtml:link rel="alternate" hreflang="ar-AE" href="${SITE_URL}/${pair.ar}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/${pair.en}" />`
      : '';
    return `  <url>
    <loc>${SITE_URL}/${page.url}</loc>${xhtmlLinks}
    <lastmod>${page.lastmod || today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400'
    }
  });
}
