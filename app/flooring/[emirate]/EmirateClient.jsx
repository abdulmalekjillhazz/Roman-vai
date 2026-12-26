'use client';

import Link from 'next/link';
import { ArrowRight, ChevronRight, MapPin, MessageCircle } from 'lucide-react';
import AppShell from '../../../src/App.jsx';
import FlooringAreaEstimator from '../../../src/components/public/FlooringAreaEstimator.jsx';
import { EMIRATE_PAGES, OFFICIAL_WHATSAPP } from '../../../src/config/flooringCluster.js';

export default function EmirateClient({ emirate }) {
  const waHref = `https://wa.me/${OFFICIAL_WHATSAPP}?text=${encodeURIComponent(
    `Hello Classical Decor ID, I need SPC or LVT flooring samples and a custom quote delivered to ${emirate.name}.`
  )}`;
  const otherEmirates = Object.values(EMIRATE_PAGES).filter(e => e.slug !== emirate.slug);

  return (
    <AppShell>
      {(onOpenQuote) => (
        <div className="bg-brand-cream min-h-screen py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto space-y-10">
            <div>
              <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs text-stone-500">
                <Link href="/" className="hover:text-stone-900">Home</Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <Link href="/category/flooring-products" className="hover:text-stone-900">Flooring</Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="font-semibold text-stone-900">{emirate.name}</span>
              </nav>

              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-amber-800">
                <MapPin className="w-3.5 h-3.5 text-[#E5A924]" />
                {emirate.eyebrow}
              </span>
              <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-stone-900 leading-tight">
                {emirate.h1}
              </h1>
              <p className="mt-4 max-w-3xl text-sm sm:text-base text-stone-600 leading-relaxed">
                {emirate.lead}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-xs font-bold text-white hover:bg-emerald-600 transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  Request {emirate.name} Quote on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => onOpenQuote?.(`SPC / LVT Flooring Sample Box — ${emirate.name}`)}
                  className="inline-flex items-center gap-2 rounded-xl bg-stone-950 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-stone-800 transition"
                >
                  Order Free Sample Box
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {emirate.highlights.map(h => (
                <div key={h.title} className="rounded-3xl border border-brand-sand bg-white p-6 shadow-xs">
                  <h2 className="font-display text-base font-bold text-stone-900">{h.title}</h2>
                  <p className="mt-2 text-sm text-stone-600 leading-relaxed">{h.text}</p>
                </div>
              ))}
            </div>

            <section className="rounded-3xl border border-brand-sand bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
                Available Flooring Collections in {emirate.name}
              </h2>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { title: 'SPC Rigid Core Flooring', desc: '100% waterproof click-lock planks with 1.5 mm IXPE backing.', cta: 'Explore SPC Flooring Dubai', href: '/product/spc-flooring' },
                  { title: 'Herringbone SPC Flooring', desc: '600 × 100 mm left/right A/B interlocking parquet planks.', cta: 'Explore Herringbone SPC', href: '/spc-flooring/herringbone' },
                  { title: 'LVT Luxury Vinyl Tiles', desc: 'Quiet, R10 anti-slip stone, concrete & wood finishes.', cta: 'Explore LVT Flooring UAE', href: '/product/lvt-flooring' }
                ].map(item => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group rounded-2xl border border-brand-sand bg-brand-cream/50 p-5 hover:border-[#E5A924] transition"
                  >
                    <h3 className="font-display text-sm font-bold text-stone-900 group-hover:text-amber-900">{item.title}</h3>
                    <p className="mt-1.5 text-xs text-stone-600 leading-relaxed">{item.desc}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-amber-900">
                      {item.cta} <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-brand-sand bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="font-serif text-2xl font-semibold text-stone-900">
                Areas We Commonly Deliver To in {emirate.name}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {emirate.areas.map(area => (
                  <span key={area} className="rounded-full border border-stone-200 bg-brand-cream px-3.5 py-1.5 text-xs font-medium text-stone-700">
                    {area}
                  </span>
                ))}
              </div>
            </section>

            <FlooringAreaEstimator onOpenQuote={onOpenQuote} />

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-mono uppercase tracking-wider text-stone-500 font-bold">Other Emirates:</span>
              {otherEmirates.map(e => (
                <Link key={e.slug} href={`/flooring/${e.slug}`} className="rounded-xl border border-brand-sand bg-white px-3.5 py-2 font-semibold hover:border-[#E5A924]">
                  {e.name}
                </Link>
              ))}
              <Link href="/guides/spc-vs-lvt-flooring-uae" className="rounded-xl border border-brand-sand bg-white px-3.5 py-2 font-semibold hover:border-[#E5A924]">
                SPC vs LVT Guide
              </Link>
              <Link href="/ar/spc-flooring-dubai" hrefLang="ar-AE" lang="ar" className="rounded-xl border border-amber-400/60 bg-amber-50 px-3.5 py-2 font-bold text-amber-950 hover:bg-amber-100">
                أرضيات SPC دبي
              </Link>
              <Link href="/ar/lvt-flooring-dubai" hrefLang="ar-AE" lang="ar" className="rounded-xl border border-amber-400/60 bg-amber-50 px-3.5 py-2 font-bold text-amber-950 hover:bg-amber-100">
                أرضيات LVT الإمارات
              </Link>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
