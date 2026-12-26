'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Mail, MessageCircle, Phone, Star } from 'lucide-react';
import AppShell from '../../../src/App.jsx';
import FallbackImage from '../../../src/components/public/FallbackImage.jsx';
import FlooringAreaEstimator from '../../../src/components/public/FlooringAreaEstimator.jsx';
import { OFFICIAL_EMAIL, OFFICIAL_PHONE, OFFICIAL_WHATSAPP } from '../../../src/config/flooringCluster.js';

export default function ArabicFlooringClient({ data, reviewsSummary = null }) {
  const isSpc = data.slug.includes('spc');
  const waHref = `https://wa.me/${OFFICIAL_WHATSAPP}?text=${encodeURIComponent(
    `مرحباً Classical Decor ID، أرغب في عينات مجانية وعرض سعر مخصص لـ ${data.h1}.`
  )}`;

  // Sync document lang attribute on Arabic pages without flipping global header/footer direction.
  useEffect(() => {
    const prevLang = document.documentElement.lang;
    document.documentElement.lang = 'ar';
    return () => {
      document.documentElement.lang = prevLang || 'en';
    };
  }, []);

  return (
    <AppShell>
      {(onOpenQuote) => (
        <div
          dir="rtl"
          lang="ar"
          style={{ fontFamily: "'Cairo', 'Plus Jakarta Sans', sans-serif" }}
          className="bg-brand-cream min-h-screen py-10 sm:py-14 px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-stone-600">
                <Link href="/" className="hover:text-stone-900 font-semibold">
                  الرئيسية
                </Link>
                <span aria-hidden="true">/</span>
                <Link href="/category/flooring-products" className="hover:text-stone-900 font-semibold">
                  الأرضيات
                </Link>
                <span aria-hidden="true">/</span>
                <span className="font-semibold text-stone-900">{isSpc ? 'أرضيات SPC دبي' : 'أرضيات LVT الإمارات'}</span>
              </nav>
              <Link
                href={data.alternateEn}
                hrefLang="en-AE"
                lang="en"
                className="rounded-xl border border-stone-300 bg-white px-3.5 py-2 font-semibold text-stone-800 hover:border-[#E5A924] transition"
              >
                English Version
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center rounded-3xl border border-brand-sand bg-white p-6 sm:p-10 shadow-xs">
              <div>
                <span className="inline-block text-[11px] font-bold text-amber-800">
                  {data.eyebrow}
                </span>
                <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 leading-[1.25]">
                  {data.h1}
                </h1>
                <p className="mt-4 text-sm sm:text-base text-stone-600 leading-[1.9]">
                  {data.lead}
                </p>

                {reviewsSummary?.reviewCount > 0 && (
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-amber-300/70 bg-amber-50/70 px-3.5 py-1.5 text-xs font-semibold text-amber-950">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{reviewsSummary.ratingValue} / 5</span>
                    <span className="text-stone-500">({reviewsSummary.reviewCount} تقييم موثق)</span>
                  </div>
                )}

                {data.specs?.length > 0 && (
                  <dl className="mt-6 rounded-2xl border border-brand-sand bg-brand-cream/60 p-4 sm:p-5 space-y-2 text-xs sm:text-[13px]">
                    {data.specs.map(s => (
                      <div key={s.label} className="flex items-start justify-between gap-4 border-b border-brand-sand/50 last:border-b-0 py-1.5">
                        <dt className="text-stone-500 shrink-0">{s.label}</dt>
                        <dd className="font-semibold text-stone-900 text-left" dir={s.ltr ? 'auto' : 'rtl'}>
                          {s.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-xs font-bold text-white hover:bg-emerald-600 transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    تواصل عبر واتساب
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenQuote?.(data.h1)}
                    className="inline-flex items-center gap-2 rounded-xl bg-stone-950 px-5 py-3 text-xs font-bold text-white hover:bg-stone-800 transition"
                  >
                    اطلب عينات مجانية وعرض سعر
                  </button>
                </div>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-stone-100 border border-brand-sand/70">
                <FallbackImage
                  src={data.heroImage}
                  alt={data.heroAlt}
                  width={1200}
                  height={900}
                  cloudinaryWidth={1200}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {data.points.map(pt => (
                <div key={pt.title} className="rounded-3xl border border-brand-sand bg-white p-6 shadow-xs">
                  <h2 className="text-lg font-bold text-stone-900">{pt.title}</h2>
                  <p className="mt-2 text-sm text-stone-600 leading-[1.85]">{pt.desc}</p>
                </div>
              ))}
            </div>

            {(data.sections?.length > 0 || data.comparison) && (
              <article className="rounded-3xl border border-brand-sand bg-white p-6 sm:p-10 shadow-xs space-y-8">
                {data.sections?.map((section, idx) => (
                  <section key={idx} className="max-w-4xl">
                    <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 leading-snug">
                      {section.heading}
                    </h2>
                    {section.paragraphs?.map((para, pIdx) => (
                      <p key={pIdx} className="mt-3 text-sm sm:text-[15px] text-stone-600 leading-[1.95]">
                        {para}
                      </p>
                    ))}
                    {section.bullets?.length > 0 && (
                      <ul className="mt-4 space-y-2.5 text-sm text-stone-700">
                        {section.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E5A924]" />
                            <span className="leading-[1.85]">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}

                {data.comparison && (
                  <section className="pt-6 border-t border-brand-sand/70">
                    <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 leading-snug">
                      {data.comparison.heading}
                    </h2>
                    <p className="mt-2 text-sm text-stone-600 leading-[1.85]">
                      {data.comparison.intro}
                    </p>
                    <div className="mt-5 overflow-x-auto rounded-2xl border border-brand-sand/80">
                      <table className="w-full text-right border-collapse text-xs sm:text-sm">
                        <thead className="bg-stone-900 text-stone-100">
                          <tr>
                            {data.comparison.headers.map((h, i) => (
                              <th key={h} className={`py-3.5 px-4 sm:px-5 font-bold ${i === 1 ? 'text-[#E5A924]' : ''}`}>
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-brand-sand/50 bg-white">
                          {data.comparison.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-brand-cream/40 transition-colors">
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className={`py-3.5 px-4 sm:px-5 ${cIdx === 0 ? 'font-bold text-stone-900' : 'text-stone-700'}`}>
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
              </article>
            )}

            <FlooringAreaEstimator
              defaultMaterial={isSpc ? 'spc-straight' : 'lvt'}
              lang="ar"
              onOpenQuote={onOpenQuote}
            />

            <section className="rounded-3xl bg-stone-950 p-7 sm:p-10 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-bold leading-snug">{data.ctaTitle}</h2>
                <p className="mt-2 text-xs sm:text-sm text-stone-300 leading-[1.9]">{data.ctaText}</p>
              </div>
              <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3 shrink-0">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-xs font-bold text-white hover:bg-emerald-600 transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span dir="ltr">{OFFICIAL_PHONE}</span>
                </a>
                <a
                  href={`mailto:${OFFICIAL_EMAIL}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-xs font-bold text-white hover:bg-white/20 transition"
                >
                  <Mail className="w-4 h-4 text-[#E5A924]" />
                  <span dir="ltr">{OFFICIAL_EMAIL}</span>
                </a>
                <a
                  href={`tel:+${OFFICIAL_WHATSAPP}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-xs font-bold text-white hover:bg-white/20 transition"
                >
                  <Phone className="w-4 h-4 text-[#E5A924]" />
                  <span>اتصال</span>
                </a>
              </div>
            </section>

            <section className="rounded-3xl border border-brand-sand bg-white p-6 sm:p-10 shadow-xs">
              <h2 className="text-2xl sm:text-3xl font-bold text-stone-900">الأسئلة الشائعة</h2>
              <div className="mt-5 divide-y divide-brand-sand/60">
                {data.faqs.map(f => (
                  <div key={f.q} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="text-base font-bold text-stone-900">{f.q}</h3>
                    <p className="mt-1.5 text-sm text-stone-600 leading-[1.85]">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>

            {data.internalLinks?.length > 0 && (
              <div className="rounded-3xl border border-brand-sand bg-white p-6 shadow-xs">
                <span className="text-[11px] font-bold text-amber-800">
                  روابط مهمة ومناطق التوريد في الإمارات
                </span>
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  {data.internalLinks.map(item => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-xl border border-brand-sand bg-brand-cream px-3.5 py-2 font-semibold text-stone-800 hover:border-[#E5A924] transition"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <Link
                href={data.otherLink.href}
                className="inline-flex items-center gap-1.5 rounded-xl border border-brand-sand bg-white px-4 py-2.5 font-bold text-amber-900 hover:border-[#E5A924]"
              >
                <span>{data.otherLink.label}</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </Link>
              <Link
                href={data.alternateEn}
                hrefLang="en-AE"
                lang="en"
                className="rounded-xl border border-brand-sand bg-white px-4 py-2.5 font-semibold text-stone-700 hover:border-[#E5A924]"
              >
                View Full English Specs
              </Link>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
