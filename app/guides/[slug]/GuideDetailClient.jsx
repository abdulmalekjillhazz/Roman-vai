'use client';

import Link from 'next/link';
import { ArrowRight, ChevronRight, Mail, MessageCircle } from 'lucide-react';
import AppShell from '../../../src/App.jsx';
import FlooringAreaEstimator from '../../../src/components/public/FlooringAreaEstimator.jsx';
import { FLOOR_GUIDES, OFFICIAL_EMAIL, OFFICIAL_WHATSAPP } from '../../../src/config/flooringCluster.js';

export default function GuideDetailClient({ guide }) {
  const waHref = `https://wa.me/${OFFICIAL_WHATSAPP}?text=${encodeURIComponent(
    `Hello Classical Decor ID, I just read "${guide.title}" and would like sample options and a custom quote for my project.`
  )}`;
  const otherGuides = FLOOR_GUIDES.filter(g => g.slug !== guide.slug);

  return (
    <AppShell>
      {(onOpenQuote) => (
        <div className="bg-brand-cream min-h-screen py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
          <article className="max-w-4xl mx-auto space-y-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
              <Link href="/" className="hover:text-stone-900">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href="/guides" className="hover:text-stone-900">Flooring Guides</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="font-medium text-stone-900 truncate max-w-[240px] sm:max-w-none">{guide.tag}</span>
            </nav>

            <header className="space-y-4">
              <div className="flex items-center gap-3 text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-amber-800">
                <span>{guide.tag}</span>
                <span className="text-stone-300">•</span>
                <span className="text-stone-500 font-medium normal-case tracking-normal">{guide.readTime}</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-stone-900 leading-[1.08] tracking-tight">
                {guide.title}
              </h1>
              <p className="font-sans text-sm sm:text-base text-stone-600 leading-relaxed">
                {guide.excerpt}
              </p>
            </header>

            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-brand-sand bg-stone-100 shadow-xs">
              <img src={guide.heroImage} alt={guide.heroAlt} className="h-full w-full object-cover" />
            </div>

            <div className="rounded-3xl border border-brand-sand bg-white p-6 sm:p-10 shadow-xs space-y-8">
              {guide.sections.map((section, idx) => (
                <section key={idx}>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 tracking-tight">
                    {section.heading}
                  </h2>
                  {section.paragraphs?.map((p, pIdx) => (
                    <p key={pIdx} className="mt-3 font-sans text-sm sm:text-[15px] leading-relaxed text-stone-600">
                      {p}
                    </p>
                  ))}
                  {section.bullets?.length > 0 && (
                    <ul className="mt-4 space-y-2.5 font-sans text-sm text-stone-700">
                      {section.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E5A924]" />
                          <span className="leading-relaxed">{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {guide.table && (
                <section className="pt-4 border-t border-brand-sand/70">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 mb-4">
                    {guide.table.heading}
                  </h2>
                  <div className="overflow-x-auto rounded-2xl border border-brand-sand/80">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead className="bg-stone-900 text-stone-100 font-mono text-[11px] uppercase tracking-wider">
                        <tr>
                          {guide.table.headers.map((h, i) => (
                            <th key={h} className={`py-3.5 px-4 ${i === 1 ? 'text-[#E5A924]' : ''}`}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-brand-sand/50 bg-white">
                        {guide.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className={`py-3.5 px-4 ${cIdx === 0 ? 'font-semibold text-stone-900' : 'text-stone-700'}`}>
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {guide.links?.length > 0 && (
                <div className="pt-6 border-t border-brand-sand/70">
                  <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-amber-800 mb-3">
                    Related Collections &amp; Tools
                  </h2>
                  <div className="flex flex-wrap gap-2.5">
                    {guide.links.map(l => (
                      <Link
                        key={l.href}
                        href={l.href}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-brand-sand bg-brand-cream px-4 py-2 text-xs font-bold text-stone-900 hover:border-[#E5A924] transition"
                      >
                        <span>{l.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-amber-800" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {guide.faqs?.length > 0 && (
                <section className="pt-6 border-t border-brand-sand/70 space-y-4">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
                    Quick Questions
                  </h2>
                  <div className="divide-y divide-brand-sand/60">
                    {guide.faqs.map((faq, fIdx) => (
                      <div key={fIdx} className="py-3.5 first:pt-0 last:pb-0">
                        <h3 className="font-display text-sm sm:text-base font-bold text-stone-900">{faq.question}</h3>
                        <p className="mt-1.5 text-xs sm:text-sm text-stone-600 leading-relaxed">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <FlooringAreaEstimator
              defaultMaterial={guide.slug.includes('lvt') && !guide.slug.includes('spc') ? 'lvt' : 'spc-straight'}
              onOpenQuote={onOpenQuote}
            />

            <div className="rounded-3xl bg-stone-950 p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="max-w-xl">
                <h2 className="font-serif text-2xl font-semibold">Need help choosing finishes?</h2>
                <p className="mt-1.5 text-xs sm:text-sm text-stone-300 leading-relaxed">
                  Talk straight to our Dubai team for complimentary samples and a quote shaped around your real room dimensions.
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
                  WhatsApp Us
                </a>
                <a
                  href={`mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(guide.title)}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-xs font-bold text-white hover:bg-white/20 transition"
                >
                  <Mail className="w-4 h-4 text-[#E5A924]" />
                  Email Us
                </a>
              </div>
            </div>

            <section className="pt-4">
              <h2 className="font-serif text-2xl font-semibold text-stone-900 mb-4">More Flooring Guides</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {otherGuides.map(g => (
                  <Link
                    key={g.slug}
                    href={`/guides/${g.slug}`}
                    className="rounded-2xl border border-brand-sand bg-white p-5 hover:border-[#E5A924] transition"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-wider text-amber-800 font-bold">{g.tag}</span>
                    <h3 className="mt-1.5 font-display text-sm font-bold text-stone-900 leading-snug">{g.title}</h3>
                  </Link>
                ))}
              </div>
            </section>
          </article>
        </div>
      )}
    </AppShell>
  );
}
