'use client';

import Link from 'next/link';
import { ArrowLeft, Mail, MessageCircle, Phone } from 'lucide-react';
import AppShell from '../../../src/App.jsx';
import FlooringAreaEstimator from '../../../src/components/public/FlooringAreaEstimator.jsx';
import { OFFICIAL_EMAIL, OFFICIAL_PHONE, OFFICIAL_WHATSAPP } from '../../../src/config/flooringCluster.js';

export default function ArabicFlooringClient({ data }) {
  const isSpc = data.slug.includes('spc');
  const waHref = `https://wa.me/${OFFICIAL_WHATSAPP}?text=${encodeURIComponent(
    `مرحباً Classical Decor ID، أرغب في عينات مجانية وعرض سعر مخصص لـ ${data.h1}.`
  )}`;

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
              <Link href="/" className="text-stone-600 hover:text-stone-900 font-semibold">
                الرئيسية · Classical Decor ID
              </Link>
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
                <img src={data.heroImage} alt={data.heroAlt} className="h-full w-full object-cover" />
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
