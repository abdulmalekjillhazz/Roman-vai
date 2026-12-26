/**
 * Shared Technical SEO Helpers for Classical Decor ID (classicaldecorid.com).
 * Handles Cloudinary OG transforms, descriptive image alt text,
 * bidirectional UAE hreflang alternates, and verified-only review schema.
 */

export function optimizeCloudinaryUrl(src, width = 1200) {
  if (!src || typeof src !== 'string') return src;
  if (!/^https:\/\/res\.cloudinary\.com\//i.test(src)) return src;
  if (/\/image\/upload\/[^/]*f_auto/.test(src)) return src;
  return src.replace('/image/upload/', `/image/upload/f_auto,q_auto,c_limit,w_${width}/`);
}

export function absoluteUrl(pathOrUrl, siteUrl) {
  if (!pathOrUrl) return `${siteUrl}/assets/business-card-cream.jpeg`;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${siteUrl}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}

export function buildBilingualAlternates({ canonicalPath, enPath, arPath, siteUrl }) {
  return {
    canonical: `${siteUrl}${canonicalPath}`,
    languages: {
      'en-AE': `${siteUrl}${enPath}`,
      'ar-AE': `${siteUrl}${arPath}`,
      'x-default': `${siteUrl}${enPath}`
    }
  };
}

const UPPERCASE_TOKENS = new Set(['spc', 'lvt', 'hb', 'pvc', 'wpc', 'pu', 'ixpe', 'ac5', 'r10', 'uv', '3d']);

export function parseFinishLabel(imgUrl, fallback = 'Signature Finish') {
  if (!imgUrl || typeof imgUrl !== 'string') return fallback;
  const filename = imgUrl.split('/').pop()?.split('?')[0] || '';
  const withoutExt = filename.replace(/\.(webp|jpe?g|png|avif)$/i, '');
  const cleaned = withoutExt
    .replace(/^(spc|lvt)-(herringbone|straight|marble)-flooring-/i, '')
    .replace(/^(spc|lvt)-flooring-/i, '')
    .replace(/-\d{2}$/, '')
    .replace(/-/g, ' ')
    .trim();

  if (!cleaned) return fallback;

  return cleaned
    .split(/\s+/)
    .map(word => {
      const lower = word.toLowerCase();
      if (UPPERCASE_TOKENS.has(lower)) return lower.toUpperCase();
      if (/^\d+(mm)?$/i.test(word)) return word.toLowerCase();
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');
}

export function buildProductImageAlt(productSlug, productName, imgUrl, index = 0) {
  const finish = parseFinishLabel(imgUrl, `${productName} finish ${index + 1}`);
  if (productSlug === 'spc-flooring') {
    const isHerringbone = /herringbone/i.test(imgUrl || '');
    const context = isHerringbone
      ? 'Dubai villa herringbone installation'
      : /commercial|showroom|office|suite/i.test(imgUrl || '')
      ? 'Dubai commercial interior'
      : 'Dubai villa installation';
    return index === 0
      ? `SPC waterproof flooring ${context} — ${finish} rigid core planks`
      : `${finish} — SPC waterproof rigid core flooring Dubai sample`;
  }
  if (productSlug === 'lvt-flooring') {
    const context = /office|commercial|reception/i.test(imgUrl || '')
      ? 'Dubai commercial office'
      : /hotel|suite/i.test(imgUrl || '')
      ? 'UAE hospitality suite'
      : /kitchen|bathroom/i.test(imgUrl || '')
      ? 'UAE villa interior'
      : 'Dubai villa installation';
    return index === 0
      ? `LVT luxury vinyl tile flooring ${context} — ${finish}`
      : `${finish} — LVT luxury vinyl tile flooring UAE finish sample`;
  }
  return `${productName} — ${finish} architectural surface in Dubai, UAE`;
}

/**
 * Fetches ONLY genuine published reviews from the live API.
 * Strictly returns null when no published reviews exist — never fabricates ratings.
 */
export async function fetchPublishedReviewsSummary(siteUrl) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 2500);
  try {
    const res = await fetch(`${siteUrl}/api/reviews`, {
      next: { revalidate: 300 },
      signal: controller.signal
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!Array.isArray(data)) return null;
    const valid = data.filter(
      r => r && typeof r.rating === 'number' && r.rating >= 1 && r.rating <= 5 && r.customerName && r.feedback
    );
    if (valid.length === 0) return null;

    const total = valid.reduce((sum, r) => sum + r.rating, 0);
    const avg = Math.round((total / valid.length) * 10) / 10;

    return {
      ratingValue: avg,
      reviewCount: valid.length,
      bestRating: 5,
      worstRating: 1,
      recent: valid.slice(0, 3).map(r => ({
        author: r.customerName,
        rating: r.rating,
        feedback: r.feedback,
        datePublished: r.createdAt ? new Date(r.createdAt).toISOString().split('T')[0] : undefined
      }))
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export function buildReviewSchemaFields(reviewsSummary) {
  if (!reviewsSummary || !reviewsSummary.reviewCount) return {};
  return {
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: reviewsSummary.ratingValue,
      reviewCount: reviewsSummary.reviewCount,
      bestRating: reviewsSummary.bestRating,
      worstRating: reviewsSummary.worstRating
    },
    review: reviewsSummary.recent.map(r => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.author },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: r.rating,
        bestRating: 5,
        worstRating: 1
      },
      reviewBody: r.feedback,
      ...(r.datePublished ? { datePublished: r.datePublished } : {})
    }))
  };
}
