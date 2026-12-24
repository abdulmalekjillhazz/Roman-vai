import { notFound } from 'next/navigation';
import CategoryClient from './CategoryClient.jsx';
import { CATEGORY_SEO_CONTENT, SITE_URL } from '../../../src/config/seoContent.js';

export const revalidate = 300;

async function fetchCategories() {
  try {
    const res = await fetch(`${SITE_URL}/api/categories`, { next: { revalidate: 300 } });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

async function resolveCategory(categorySlug) {
  const categories = await fetchCategories();
  const apiMatch = categories.find(c => c.slug === categorySlug);
  const seoFallback = CATEGORY_SEO_CONTENT[categorySlug];
  if (apiMatch) {
    return {
      slug: apiMatch.slug,
      name: apiMatch.name,
      title: apiMatch.seoTitle || seoFallback?.metaTitle || `${apiMatch.name} | Classical Decor ID`,
      description: apiMatch.seoDescription || seoFallback?.metaDescription || apiMatch.description || undefined
    };
  }
  if (seoFallback) {
    return {
      slug: categorySlug,
      name: seoFallback.name,
      title: seoFallback.metaTitle,
      description: seoFallback.metaDescription
    };
  }
  return null;
}

export async function generateMetadata({ params }) {
  const { categorySlug } = await params;
  const category = await resolveCategory(categorySlug);
  if (!category) {
    return {
      title: 'Category Not Found | Classical Decor ID',
      robots: { index: false, follow: false }
    };
  }
  return {
    title: category.title,
    description: category.description,
    alternates: { canonical: `${SITE_URL}/category/${category.slug}` },
    openGraph: {
      title: category.title,
      description: category.description,
      url: `${SITE_URL}/category/${category.slug}`,
      images: ['/assets/business-card-cream.jpeg']
    }
  };
}

export default async function CategoryRoute({ params }) {
  const { categorySlug } = await params;
  const category = await resolveCategory(categorySlug);
  if (!category) {
    notFound();
  }
  return <CategoryClient categorySlug={categorySlug} />;
}
