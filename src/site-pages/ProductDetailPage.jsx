import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import axios from 'axios';
import { ArrowRight, Mail, MessageCircle, Star } from 'lucide-react';
import FallbackImage from '../components/public/FallbackImage.jsx';
import OfficialArchiveVaultCard from '../components/public/OfficialArchiveVaultCard.jsx';
import FlooringAreaEstimator from '../components/public/FlooringAreaEstimator.jsx';
import PrintSpecButton from '../components/public/PrintSpecButton.jsx';
import PrintableSpecHeader from '../components/public/PrintableSpecHeader.jsx';
import { getWhatsAppInquiryLink } from '../utils/whatsappHelper.js';
import { buildProductImageAlt } from '../utils/seoHelpers.js';
import { OFFICIAL_EMAIL, PRODUCT_SEO_CONTENT } from '../config/seoContent.js';
import cloudCatalog from '../../data/products_cloudinary.json';
import localCatalog from '../../data/products_data.json';

const STATIC_CATALOG = cloudCatalog.length ? cloudCatalog : localCatalog;

export default function ProductDetailPage({ onOpenQuote, slug, initialProduct = null, reviewsSummary = null }) {
  const [product, setProduct] = useState(initialProduct);
  const [selectedImage, setSelectedImage] = useState(0);
  const [loading, setLoading] = useState(!initialProduct);
  const fallbackImage = '/assets/decorforall/flexible-stone-desert-gold-accent-wall-10.webp';

  useEffect(() => {
    if (initialProduct && (initialProduct.slug === slug || initialProduct.id === slug)) {
      setProduct(initialProduct);
      setLoading(false);
    }
  }, [initialProduct, slug]);

  useEffect(() => {
    const controller = new AbortController();
    const hasMatchingInitial = Boolean(initialProduct && (initialProduct.slug === slug || initialProduct.id === slug));
    if (!hasMatchingInitial) {
      setLoading(true);
      setProduct(null);
    }

    const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || '/api';
    axios
      .get(`${apiBase}/products/${slug}`, { signal: controller.signal })
      .then(res => {
        if (!res.data?.name || !res.data?.slug) {
          throw new Error(`Product API returned invalid data for "${slug}".`);
        }
        setProduct(res.data);
        if (!hasMatchingInitial || res.data.images?.[0] !== initialProduct?.images?.[0]) {
          setSelectedImage(0);
        }
      })
      .catch(error => {
        if (controller.signal.aborted) return;
        if (error.response?.status === 404) {
          if (!hasMatchingInitial) setProduct(null);
          return;
        }
        if (hasMatchingInitial) return;
        const staticProduct = STATIC_CATALOG.find(item => item.slug === slug || item.id === slug);
        if (staticProduct) {
          setProduct(staticProduct);
          setSelectedImage(0);
          return;
        }
        console.error(`Unable to load product details for "${slug}".`, error);
        setProduct(null);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [slug, initialProduct]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center font-sans text-sm text-brand-muted">
        Loading technical specifications...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
        <h1 className="font-display text-2xl font-bold text-brand-charcoal">Material Not Found</h1>
        <p className="font-sans text-sm text-brand-muted mt-2">The requested specification sheet could not be located.</p>
        <Link href="/" className="mt-5 px-5 py-2.5 bg-brand-charcoal text-white rounded-xl text-xs font-bold font-sans">
          Return to Trade Catalog
        </Link>
      </div>
    );
  }

  const sku = product.sku || product.pfcCode || product.id || 'N/A';
  const waLink = getWhatsAppInquiryLink({ product, category: product.categoryName });
  const images = product.images && product.images.length > 0 ? product.images : [];
  const seoCopy = PRODUCT_SEO_CONTENT[product.slug] || null;
  const mailLink = `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(`Sample & Quotation Inquiry — ${product.name}`)}`;

  return (
    <div className="bg-brand-cream min-h-screen py-10 sm:py-14 px-4 sm:px-6 lg:px-8 print:bg-white print:py-0 print:px-0">
      <div className="max-w-6xl mx-auto">
        <PrintableSpecHeader sku={sku} />
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="print:hidden flex flex-wrap items-center gap-2 text-xs font-sans text-brand-muted mb-6">
          <Link href="/" className="hover:text-brand-charcoal transition">Home</Link>
          <span>/</span>
          <Link href={`/category/${product.category || 'flooring-products'}`} className="hover:text-brand-charcoal transition capitalize">
            {product.categoryName || 'Materials'}
          </Link>
          <span>/</span>
          <span className="font-medium text-brand-charcoal">{product.name}</span>
        </nav>

        {/* Product Specification Box */}
        <div className="bg-white rounded-3xl border border-brand-sand overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 p-6 sm:p-10">
          {/* Gallery View */}
          <div className="flex flex-col gap-4">
            <div className="relative h-80 sm:h-96 md:h-[420px] rounded-2xl bg-stone-100 overflow-hidden border border-brand-sand/50 shadow-inner">
              <FallbackImage
                src={images[selectedImage] || images[0] || fallbackImage}
                alt={buildProductImageAlt(product.slug, product.name, images[selectedImage] || images[0] || fallbackImage, selectedImage)}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                fallbackSrc={fallbackImage}
                cloudinaryWidth={1200}
                width={1200}
                height={900}
                fetchPriority="high"
                loading="eager"
                decoding="async"
              />
            </div>

            {/* Clean Status & SKU Bar */}
            <div className="flex items-center justify-between gap-2 px-1">
              <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${
                product.inStock ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-stone-100 text-stone-700'
              }`}>
                <span className={`h-1.5 w-1.5 rounded-full ${product.inStock ? 'bg-emerald-600' : 'bg-stone-400'}`} />
                {product.inStock ? 'UAE Warehouse Stock' : 'Pre-Order / Indent'}
              </span>
              <span className="text-[11px] font-mono text-stone-500">
                SKU: {sku}
              </span>
            </div>

            {/* Thumbnail selector */}
            {images.length > 1 && (
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs text-brand-muted">
                  <span className="font-semibold uppercase tracking-wider text-[10px]">Select Finish Texture</span>
                  <span className="font-mono text-[11px] text-brand-charcoal font-medium">Tap to switch finish</span>
                </div>
                <div className="flex gap-2.5 overflow-x-auto pb-2 [scrollbar-width:thin]">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImage(idx)}
                      aria-label={`Select ${product.name} finish option ${idx + 1}`}
                      className={`group relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                        selectedImage === idx
                          ? 'border-[#E5A924] ring-2 ring-[#E5A924]/40 scale-105 shadow-md'
                          : 'border-brand-sand/70 opacity-70 hover:opacity-100 hover:border-stone-400'
                      }`}
                    >
                      <FallbackImage
                        src={img || fallbackImage}
                        alt={buildProductImageAlt(product.slug, product.name, img || fallbackImage, idx + 1)}
                        className="h-full w-full object-cover"
                        fallbackSrc={fallbackImage}
                        cloudinaryWidth={160}
                        width={80}
                        height={80}
                        loading="lazy"
                        decoding="async"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Details & Specifications */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="font-sans text-xs uppercase tracking-[0.2em] text-brand-bronze font-bold">
                {seoCopy?.eyebrow || product.categoryName}
              </span>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-brand-charcoal mt-1.5 leading-tight">
                {seoCopy?.h1 || product.name}
              </h1>

              <p className="font-sans text-sm text-brand-muted mt-4 leading-relaxed">
                {seoCopy?.lead || product.description}
              </p>

              {reviewsSummary?.reviewCount > 0 && (
                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-amber-300/70 bg-amber-50/70 px-3.5 py-1.5 text-xs font-semibold text-amber-950">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{reviewsSummary.ratingValue} / 5</span>
                  <span className="text-stone-500">({reviewsSummary.reviewCount} verified {reviewsSummary.reviewCount === 1 ? 'review' : 'reviews'})</span>
                </div>
              )}

              {/* Technical Spec Sheet Table */}
              <div className="mt-8 rounded-2xl border border-brand-sand bg-brand-cream/60 p-5 sm:p-6">
                <h2 className="border-b border-brand-sand/80 pb-3 font-display text-xs font-bold uppercase tracking-wider text-brand-charcoal">
                  Product Specifications
                </h2>

                <dl className="mt-3.5 space-y-2.5 font-sans text-xs">
                  <div className="flex justify-between border-b border-brand-sand/40 py-1 gap-4">
                    <dt className="text-brand-muted">Thickness</dt>
                    <dd className="font-mono font-semibold text-brand-charcoal text-right">{product.specifications?.thickness || 'Available on request'}</dd>
                  </div>
                  <div className="flex justify-between border-b border-brand-sand/40 py-1 gap-4">
                    <dt className="text-brand-muted">Dimensions</dt>
                    <dd className="font-mono font-semibold text-brand-charcoal text-right">{product.specifications?.dimensions || 'Available on request'}</dd>
                  </div>
                  <div className="flex justify-between border-b border-brand-sand/40 py-1 gap-4">
                    <dt className="text-brand-muted">Material</dt>
                    <dd className="max-w-[60%] text-right font-sans font-medium text-brand-charcoal">{product.specifications?.material || 'Architectural grade'}</dd>
                  </div>
                  <div className="flex justify-between py-1 gap-4">
                    <dt className="text-brand-muted">Delivery</dt>
                    <dd className="font-sans font-semibold text-emerald-700 text-right">Dubai &amp; UAE dispatch support</dd>
                  </div>
                </dl>

                {product.specifications?.features && product.specifications.features.length > 0 && (
                  <div className="mt-4 border-t border-brand-sand/80 pt-4">
                    <h3 className="mb-2 font-sans text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                      Key Highlights
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {product.specifications.features.map((feat, i) => (
                        <span key={i} className="rounded-md border border-brand-sand bg-white px-2.5 py-1 font-sans text-[11px] text-brand-charcoal">
                          ✓ {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <p className="mt-4 text-xs font-sans text-stone-500 leading-relaxed">
                Looking for pricing? Every space is quoted individually based on finish, quantity, trims, and delivery location. Reach out anytime—we reply quickly with clear options and sample availability.
              </p>
            </div>

            <div className="print:hidden mt-6 grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => onOpenQuote?.(`${product.name} (SKU: ${sku})`)}
                className="w-full rounded-xl border border-brand-charcoal bg-white px-4 py-3.5 text-xs font-sans font-bold tracking-wide text-brand-charcoal shadow-sm transition hover:bg-brand-cream"
              >
                Request Free Sample &amp; Quote
              </button>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-whatsapp px-4 py-3.5 text-center text-xs font-sans font-bold tracking-wide text-white shadow-sm transition hover:bg-emerald-600"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <PrintSpecButton className="sm:col-span-2 w-full py-3" />
            </div>
          </div>
        </div>

        {/* Rich Humanized Editorial Guide & Comparison (SPC / LVT Pillar Content) */}
        {seoCopy && (
          <div className="mt-10 space-y-8">
            <article className="rounded-3xl border border-brand-sand bg-white p-6 sm:p-10 shadow-xs space-y-8">
              {seoCopy.sections.map((section, idx) => (
                <section key={idx} className="max-w-4xl">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-brand-charcoal tracking-tight">
                    {section.heading}
                  </h2>
                  {section.paragraphs?.map((para, pIdx) => (
                    <p key={pIdx} className="mt-3 font-sans text-sm sm:text-[15px] leading-relaxed text-stone-600">
                      {para}
                    </p>
                  ))}
                  {section.bullets?.length > 0 && (
                    <ul className="mt-4 space-y-2.5 font-sans text-sm text-stone-700">
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E5A924]" />
                          <span className="leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* Side-by-Side SPC vs LVT Comparison */}
              {seoCopy.comparison && (
                <section className="pt-6 border-t border-brand-sand/70">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
                    <div className="max-w-2xl">
                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-brand-charcoal tracking-tight">
                        {seoCopy.comparison.heading}
                      </h2>
                      <p className="mt-2 font-sans text-sm text-stone-600 leading-relaxed">
                        {seoCopy.comparison.intro}
                      </p>
                    </div>
                    {seoCopy.comparison.relatedLink && (
                      <Link
                        href={seoCopy.comparison.relatedLink.href}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/60 bg-amber-50/70 px-4 py-2.5 text-xs font-bold text-amber-950 hover:bg-amber-100 transition shrink-0"
                      >
                        <span>{seoCopy.comparison.relatedLink.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>

                  <div className="overflow-x-auto rounded-2xl border border-brand-sand/80">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead className="bg-stone-900 text-stone-100 font-mono text-[11px] uppercase tracking-wider">
                        <tr>
                          <th className="py-3.5 px-4 sm:px-5">What Matters</th>
                          <th className="py-3.5 px-4 sm:px-5 text-[#E5A924]">SPC Flooring</th>
                          <th className="py-3.5 px-4 sm:px-5">LVT Flooring</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-brand-sand/50 bg-white">
                        {seoCopy.comparison.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-brand-cream/40 transition-colors">
                            <td className="py-3.5 px-4 sm:px-5 font-semibold text-stone-900">{row.feature}</td>
                            <td className="py-3.5 px-4 sm:px-5 text-stone-700">{row.spc}</td>
                            <td className="py-3.5 px-4 sm:px-5 text-stone-700">{row.lvt}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* Warm Contact-First Quotation Banner (Zero Online Prices) */}
              <section className="rounded-2xl bg-gradient-to-r from-stone-950 via-[#1c1917] to-stone-950 p-6 sm:p-8 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-2xl">
                  <h2 className="font-serif text-2xl font-semibold text-white">
                    {seoCopy.ctaTitle}
                  </h2>
                  <p className="mt-2 font-sans text-xs sm:text-sm text-stone-300 leading-relaxed">
                    {seoCopy.ctaText}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-xs font-bold text-white hover:bg-emerald-600 transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Us
                  </a>
                  <a
                    href={mailLink}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-xs font-bold text-white hover:bg-white/20 transition"
                  >
                    <Mail className="w-4 h-4 text-[#E5A924]" />
                    Email Team
                  </a>
                </div>
              </section>
            </article>

            {/* Interactive Zero-Price Area Estimator for SPC & LVT */}
            {(product.slug === 'spc-flooring' || product.slug === 'lvt-flooring') && (
              <FlooringAreaEstimator
                defaultMaterial={product.slug === 'lvt-flooring' ? 'lvt' : 'spc-straight'}
                onOpenQuote={onOpenQuote}
              />
            )}

            {/* Quick Cluster Links for Topical Authority */}
            {(product.slug === 'spc-flooring' || product.slug === 'lvt-flooring') && (
              <div className="rounded-3xl border border-brand-sand bg-white p-6 shadow-xs">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-amber-800">
                  Helpful UAE Guides &amp; Regions
                </span>
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  <Link href="/category/flooring-products" className="rounded-xl border border-brand-sand bg-brand-cream px-3.5 py-2 font-semibold hover:border-[#E5A924]">All Flooring Products</Link>
                  <Link href="/spc-flooring/herringbone" className="rounded-xl border border-brand-sand bg-brand-cream px-3.5 py-2 font-semibold hover:border-[#E5A924]">Herringbone SPC Dubai</Link>
                  <Link href="/guides" className="rounded-xl border border-brand-sand bg-brand-cream px-3.5 py-2 font-semibold hover:border-[#E5A924]">Flooring Guides</Link>
                  <Link href="/guides/spc-vs-lvt-flooring-uae" className="rounded-xl border border-brand-sand bg-brand-cream px-3.5 py-2 font-semibold hover:border-[#E5A924]">SPC vs LVT UAE</Link>
                  <Link href="/guides/spc-flooring-over-existing-tiles-dubai" className="rounded-xl border border-brand-sand bg-brand-cream px-3.5 py-2 font-semibold hover:border-[#E5A924]">Install Over Tiles</Link>
                  <Link href="/guides/lvt-glue-down-vs-click-lock-uae" className="rounded-xl border border-brand-sand bg-brand-cream px-3.5 py-2 font-semibold hover:border-[#E5A924]">LVT Glue-Down vs Click</Link>
                  <Link href="/guides/what-affects-flooring-quote-uae" className="rounded-xl border border-brand-sand bg-brand-cream px-3.5 py-2 font-semibold hover:border-[#E5A924]">What Affects a Quote?</Link>
                  <Link href="/projects" className="rounded-xl border border-brand-sand bg-white px-3.5 py-2 font-semibold hover:border-[#E5A924]">UAE Projects Portfolio</Link>
                  <Link href="/flooring/abu-dhabi" className="rounded-xl border border-brand-sand bg-white px-3.5 py-2 font-semibold hover:border-[#E5A924]">Abu Dhabi</Link>
                  <Link href="/flooring/sharjah" className="rounded-xl border border-brand-sand bg-white px-3.5 py-2 font-semibold hover:border-[#E5A924]">Sharjah</Link>
                  <Link href="/flooring/ajman" className="rounded-xl border border-brand-sand bg-white px-3.5 py-2 font-semibold hover:border-[#E5A924]">Ajman</Link>
                  <Link
                    href={product.slug === 'spc-flooring' ? '/ar/spc-flooring-dubai' : '/ar/lvt-flooring-dubai'}
                    hrefLang="ar-AE"
                    lang="ar"
                    className="rounded-xl border border-amber-400/60 bg-amber-50 px-3.5 py-2 font-bold text-amber-950 hover:bg-amber-100"
                  >
                    {product.slug === 'spc-flooring' ? 'العربية: أرضيات SPC دبي' : 'العربية: أرضيات LVT الإمارات'}
                  </Link>
                </div>
              </div>
            )}

            {/* Product-Specific Humanized FAQs */}
            {seoCopy.faqs?.length > 0 && (
              <section aria-labelledby="product-faq-title" className="rounded-3xl border border-brand-sand bg-white p-6 sm:p-10 shadow-xs">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-brand-bronze">
                  Helpful Answers
                </span>
                <h2 id="product-faq-title" className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-brand-charcoal">
                  Common Questions About {product.name}
                </h2>
                <div className="mt-6 divide-y divide-brand-sand/60">
                  {seoCopy.faqs.map((faq, fIdx) => (
                    <div key={fIdx} className="py-4 first:pt-0 last:pb-0">
                      <h3 className="font-display text-sm sm:text-base font-bold text-stone-900">
                        {faq.question}
                      </h3>
                      <p className="mt-1.5 font-sans text-xs sm:text-sm text-stone-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* Heavy Vault Banner */}
        <OfficialArchiveVaultCard
          categorySlug={product.slug}
          categoryTitle={product.name}
          layout="banner"
        />

        {/* Quick Navigation to Other Materials */}
        <div className="mt-12 rounded-3xl border border-brand-sand bg-white/80 p-6 sm:p-8 backdrop-blur-sm shadow-xs">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-brand-sand/60 pb-4">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-brand-bronze">
                Architectural Portfolio · Dubai &amp; UAE
              </span>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-brand-charcoal mt-1">
                Explore More Material Collections
              </h2>
            </div>
            <Link
              href="/#product-catalog"
              className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-stone-800"
            >
              Back to Catalog
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {[
              { name: 'SPC Flooring', slug: 'spc-flooring' },
              { name: 'LVT Flooring', slug: 'lvt-flooring' },
              { name: 'Flexible stone', slug: 'flexible-stone' },
              { name: 'WPC Chipboard Panel & Sheet', slug: 'wpc-chipboard-panel-sheet' },
              { name: 'Wall Panel', slug: 'wall-panel' },
              { name: 'PU Stone', slug: 'pu-stone' },
              { name: 'Molding', slug: 'molding' },
              { name: 'Columns & Partition', slug: 'columns-partition' },
              { name: 'Acoustic Panel', slug: 'acoustic-panel' },
              { name: 'PVC Marble Sheet', slug: 'pvc-marble-sheet' },
              { name: '3D VELVET FABRIC Roll', slug: '3d-velvet-fabric-roll' },
              { name: '3D SOFT STONE ROLL', slug: '3d-soft-stone-roll' },
              { name: 'Flexible 3D SHEET', slug: 'flexible-3d-sheet' },
              { name: 'Aluminium profiles', slug: 'aluminium-profiles' },
              { name: 'Silicon', slug: 'silicon' }
            ].filter(p => p.slug !== product.slug).map(cat => (
              <Link
                key={cat.slug}
                href={`/product/${cat.slug}`}
                className="inline-flex min-h-9 sm:min-h-10 items-center gap-1.5 rounded-xl border border-brand-sand bg-white px-3.5 py-2 font-sans text-xs font-medium text-stone-700 transition hover:border-[#E5A924] hover:bg-stone-50 hover:text-stone-950 shadow-2xs active:scale-95"
              >
                <span>{cat.name}</span>
                <span className="text-stone-400">→</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
