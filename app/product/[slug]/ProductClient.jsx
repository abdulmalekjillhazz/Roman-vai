'use client';

import { useParams } from 'next/navigation';
import AppShell from '../../../src/App.jsx';
import ProductDetailPage from '../../../src/site-pages/ProductDetailPage.jsx';

export default function ProductClient({ initialProduct = null, slug: propSlug, reviewsSummary = null }) {
  const params = useParams();
  const slug = propSlug || params?.slug;

  return (
    <AppShell>
      {(onOpenQuote) => (
        <ProductDetailPage
          slug={slug}
          initialProduct={initialProduct}
          reviewsSummary={reviewsSummary}
          onOpenQuote={onOpenQuote}
        />
      )}
    </AppShell>
  );
}
