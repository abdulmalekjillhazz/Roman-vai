'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2, ChevronRight, Mail, MessageCircle } from 'lucide-react';
import AppShell from '../../../src/App.jsx';
import FlooringAreaEstimator from '../../../src/components/public/FlooringAreaEstimator.jsx';
import PrintSpecButton from '../../../src/components/public/PrintSpecButton.jsx';
import PrintableSpecHeader from '../../../src/components/public/PrintableSpecHeader.jsx';
import {
  HERRINGBONE_IMAGES,
  HERRINGBONE_SPC_CONTENT,
  OFFICIAL_EMAIL,
  OFFICIAL_WHATSAPP
} from '../../../src/config/flooringCluster.js';

export default function HerringboneClient() {
  const c = HERRINGBONE_SPC_CONTENT;
  const waHref = `https://wa.me/${OFFICIAL_WHATSAPP}?text=${encodeURIComponent(
    'Hello Classical Decor ID, I am interested in Herringbone SPC Flooring in UAE. Please share finish options, free samples, and a custom quote.'
  )}`;

  return (
    <AppShell>
      {(onOpenQuote) => (
        <div className="bg-brand-cream min-h-screen py-10 sm:py-14 px-4 sm:px-6 lg:px-8 print:bg-white print:py-0 print:px-0">
          <div className="max-w-7xl mx-auto space-y-12">
            <PrintableSpecHeader sku="SPC-HERRINGBONE-AB" />
            <div>
              <nav aria-label="Breadcrumb" className="print:hidden mb-5 flex flex-wrap items-center gap-2 text-xs text-stone-500">
                <Link href="/" className="hover:text-stone-900">Home</Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <Link href="/product/spc-flooring" className="hover:text-stone-900">SPC Flooring</Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="font-semibold text-stone-900">Herringbone SPC</span>
              </nav>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center bg-white rounded-3xl border border-brand-sand p-6 sm:p-10 shadow-xs">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-amber-800">
                    {c.eyebrow}
                  </span>
                  <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-stone-900 leading-[1.06]">
                    {c.h1}
                  </h1>
                  <p className="mt-4 font-sans text-sm sm:text-base text-stone-600 leading-relaxed">
                    {c.lead}
                  </p>

                  <dl className="mt-6 rounded-2xl border border-brand-sand bg-brand-cream/60 p-4 sm:p-5 space-y-2 text-xs">
                    {c.specs.map(s => (
                      <div key={s.label} className="flex justify-between gap-4 border-b border-brand-sand/50 last:border-b-0 py-1.5">
                        <dt className="text-stone-500">{s.label}</dt>
                        <dd className="font-mono font-semibold text-stone-900 text-right">{s.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="print:hidden mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenQuote?.('Herringbone SPC Flooring — Sample & Quote')}
                      className="inline-flex items-center gap-2 rounded-xl bg-stone-950 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-stone-800 transition"
                    >
                      Request Free Sample &amp; Quote
                    </button>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-xs font-bold text-white hover:bg-emerald-600 transition"
                    >
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp Desk
                    </a>
                    <PrintSpecButton />
                  </div>
                </div>

                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-stone-100 border border-brand-sand/70">
                  <img src={c.heroImage} alt={c.heroAlt} className="h-full w-full object-cover" />
                </div>
              </div>
            </div>

            <section>
              <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-stone-900 mb-6">
                Why Designers Pick Herringbone SPC Across the UAE
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {c.whyPoints.map(pt => (
                  <div key={pt.title} className="rounded-2xl border border-brand-sand bg-white p-6 shadow-xs">
                    <CheckCircle2 className="w-5 h-5 text-[#E5A924] mb-3" />
                    <h3 className="font-display text-sm font-bold text-stone-900">{pt.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-stone-600">{pt.body}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-stone-900">
                    Herringbone SPC Finishes &amp; Installed Views
                  </h2>
                  <p className="mt-1.5 text-sm text-stone-600">
                    Ask for real cut planks of any shade below to compare under your own home or project lighting.
                  </p>
                </div>
                <Link
                  href="/product/spc-flooring"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 hover:translate-x-0.5 transition-transform"
                >
                  <span>All SPC Straight &amp; HB</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {HERRINGBONE_IMAGES.map(img => (
                  <figure key={img.src} className="overflow-hidden rounded-2xl border border-brand-sand bg-white shadow-xs">
                    <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100">
                      <img src={img.src} alt={img.alt} loading="lazy" className="h-full w-full object-cover hover:scale-105 transition-transform duration-500" />
                    </div>
                    <figcaption className="px-3 py-2.5 text-xs font-semibold text-stone-800">{img.title}</figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <FlooringAreaEstimator defaultMaterial="spc-herringbone" onOpenQuote={onOpenQuote} />

            <section className="rounded-3xl border border-brand-sand bg-white p-6 sm:p-10 shadow-xs">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
                Herringbone SPC FAQs
              </h2>
              <div className="mt-5 divide-y divide-brand-sand/60">
                {c.faqs.map(faq => (
                  <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="font-display text-sm sm:text-base font-bold text-stone-900">{faq.question}</h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-stone-600 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-mono uppercase tracking-wider text-stone-500 font-bold">Explore more:</span>
              <Link href="/product/spc-flooring" className="rounded-xl border border-brand-sand bg-white px-3.5 py-2 font-semibold hover:border-[#E5A924]">SPC Flooring Dubai</Link>
              <Link href="/product/lvt-flooring" className="rounded-xl border border-brand-sand bg-white px-3.5 py-2 font-semibold hover:border-[#E5A924]">LVT Flooring UAE</Link>
              <Link href="/guides/spc-vs-lvt-flooring-uae" className="rounded-xl border border-brand-sand bg-white px-3.5 py-2 font-semibold hover:border-[#E5A924]">SPC vs LVT Guide</Link>
              <Link href="/guides/spc-flooring-over-existing-tiles-dubai" className="rounded-xl border border-brand-sand bg-white px-3.5 py-2 font-semibold hover:border-[#E5A924]">Install Over Tiles</Link>
              <Link href="/ar/spc-flooring-dubai" hrefLang="ar-AE" lang="ar" className="rounded-xl border border-amber-400/60 bg-amber-50 px-3.5 py-2 font-bold text-amber-950 hover:bg-amber-100">أرضيات SPC دبي</Link>
              <a href={`mailto:${OFFICIAL_EMAIL}`} className="inline-flex items-center gap-1 rounded-xl border border-brand-sand bg-white px-3.5 py-2 font-semibold hover:border-[#E5A924]">
                <Mail className="w-3.5 h-3.5 text-amber-800" />
                {OFFICIAL_EMAIL}
              </a>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
