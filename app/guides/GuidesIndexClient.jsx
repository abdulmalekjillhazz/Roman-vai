'use client';

import Link from 'next/link';
import { ArrowRight, BookOpen, ChevronRight, MessageCircle } from 'lucide-react';
import AppShell from '../../src/App.jsx';
import FlooringAreaEstimator from '../../src/components/public/FlooringAreaEstimator.jsx';
import { FLOOR_GUIDES, OFFICIAL_WHATSAPP } from '../../src/config/flooringCluster.js';

export default function GuidesIndexClient() {
  const waHref = `https://wa.me/${OFFICIAL_WHATSAPP}?text=${encodeURIComponent(
    'Hello Classical Decor ID, I have a question about SPC or LVT flooring for my UAE project.'
  )}`;

  return (
    <AppShell>
      {(onOpenQuote) => (
        <div className="bg-brand-cream min-h-screen py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto space-y-12">
            <div>
              <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs text-stone-500">
                <Link href="/" className="hover:text-stone-900">Home</Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="font-semibold text-stone-900">Flooring Guides</span>
              </nav>

              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-amber-800">
                <BookOpen className="w-3.5 h-3.5 text-[#E5A924]" />
                Dubai &amp; UAE Flooring Knowledge Hub
              </span>
              <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-stone-900 tracking-tight">
                Practical SPC &amp; LVT Flooring Guides for the UAE
              </h1>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-stone-600 leading-relaxed">
                Straightforward answers written for homeowners, interior designers, and contractors—covering Dubai’s climate, laying planks over existing tiles, wear layers, and how quotations work.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {FLOOR_GUIDES.map((guide) => (
                <article
                  key={guide.slug}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-brand-sand bg-white shadow-xs hover:border-[#E5A924] hover:shadow-lg transition-all"
                >
                  <Link href={`/guides/${guide.slug}`} className="relative aspect-[16/9] w-full overflow-hidden bg-stone-100 block">
                    <img
                      src={guide.heroImage}
                      alt={guide.heroAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center gap-3 text-[11px] font-mono text-amber-800 font-semibold">
                      <span>{guide.tag}</span>
                      <span className="text-stone-300">•</span>
                      <span className="text-stone-500 font-normal">{guide.readTime}</span>
                    </div>
                    <h2 className="mt-2 font-serif text-2xl font-semibold text-stone-900 leading-snug group-hover:text-amber-900 transition-colors">
                      <Link href={`/guides/${guide.slug}`}>{guide.title}</Link>
                    </h2>
                    <p className="mt-2.5 text-sm text-stone-600 leading-relaxed flex-1">
                      {guide.excerpt}
                    </p>
                    <div className="mt-5 pt-4 border-t border-stone-100">
                      <Link
                        href={`/guides/${guide.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 hover:translate-x-0.5 transition-transform"
                      >
                        <span>Read Full Guide</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <FlooringAreaEstimator onOpenQuote={onOpenQuote} />

            <div className="rounded-3xl bg-stone-950 p-7 sm:p-10 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-xl">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold">Want advice for your exact floor plan?</h2>
                <p className="mt-2 text-xs sm:text-sm text-stone-300 leading-relaxed">
                  Send us a quick photo or approximate room size on WhatsApp—our Dubai team will recommend SPC or LVT finishes, share free sample options, and prepare a tailored quote.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-xs font-bold text-white hover:bg-emerald-600 transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
                <Link
                  href="/product/spc-flooring"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-xs font-bold text-white hover:bg-white/20 transition"
                >
                  SPC Flooring Dubai
                </Link>
                <Link
                  href="/product/lvt-flooring"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-xs font-bold text-white hover:bg-white/20 transition"
                >
                  LVT Flooring UAE
                </Link>
                <Link
                  href="/spc-flooring/herringbone"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-xs font-bold text-white hover:bg-white/20 transition"
                >
                  Herringbone SPC
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
