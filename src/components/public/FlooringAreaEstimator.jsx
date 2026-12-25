'use client';

import React, { useMemo, useState } from 'react';
import { Calculator, MessageCircle, Sparkles } from 'lucide-react';
import { OFFICIAL_WHATSAPP } from '../../config/flooringCluster.js';

const MATERIALS = [
  { id: 'spc-straight', labelEn: 'SPC Straight Plank', labelAr: 'SPC مستقيم', buffer: 0.1 },
  { id: 'spc-herringbone', labelEn: 'SPC Herringbone', labelAr: 'SPC هيرينج بون', buffer: 0.15 },
  { id: 'lvt', labelEn: 'LVT Luxury Vinyl Tile', labelAr: 'LVT بلاط فينيل', buffer: 0.1 }
];

const EMIRATES = ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Other UAE'];

export default function FlooringAreaEstimator({
  defaultMaterial = 'spc-straight',
  lang = 'en',
  onOpenQuote
}) {
  const isAr = lang === 'ar';
  const [mode, setMode] = useState('dims'); // 'dims' | 'sqm'
  const [length, setLength] = useState('6');
  const [width, setWidth] = useState('4');
  const [directSqm, setDirectSqm] = useState('45');
  const [materialId, setMaterialId] = useState(defaultMaterial);
  const [emirate, setEmirate] = useState('Dubai');

  const selected = MATERIALS.find(m => m.id === materialId) || MATERIALS[0];

  const calc = useMemo(() => {
    const raw =
      mode === 'dims'
        ? Math.max(0, (parseFloat(length) || 0) * (parseFloat(width) || 0))
        : Math.max(0, parseFloat(directSqm) || 0);
    const netSqm = Math.round(raw * 10) / 10;
    const bufferPct = Math.round(selected.buffer * 100);
    const orderSqm = netSqm > 0 ? Math.ceil(netSqm * (1 + selected.buffer)) : 0;
    const extraSqm = orderSqm > 0 ? Math.max(0, Math.round((orderSqm - netSqm) * 10) / 10) : 0;
    return { netSqm, bufferPct, orderSqm, extraSqm };
  }, [mode, length, width, directSqm, selected]);

  const waHref = useMemo(() => {
    const matLabel = isAr ? selected.labelAr : selected.labelEn;
    const text = isAr
      ? `مرحباً Classical Decor ID، أحتاج عرض سعر وعينات لمشروع ${matLabel} في ${emirate}. المساحة الصافية تقريباً ${calc.netSqm} متر مربع، ومع نسبة الهالك (${calc.bufferPct}%) الكمية المقترحة ${calc.orderSqm} متر مربع.`
      : `Hello Classical Decor ID, I'd like a custom quote and sample options for ${matLabel} in ${emirate}. Net room area: ~${calc.netSqm} sqm (${calc.orderSqm} sqm recommended incl. ${calc.bufferPct}% cutting buffer).`;
    return `https://wa.me/${OFFICIAL_WHATSAPP}?text=${encodeURIComponent(text)}`;
  }, [isAr, selected, emirate, calc]);

  return (
    <section
      id="area-estimator"
      dir={isAr ? 'rtl' : 'ltr'}
      className="rounded-3xl border border-amber-400/40 bg-gradient-to-br from-white via-[#FAF6EE] to-amber-50/40 p-6 sm:p-8 shadow-sm"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-brand-sand/80 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-amber-800">
            <Calculator className="w-3.5 h-3.5 text-[#E5A924]" />
            {isAr ? 'حاسبة المساحة التقديرية (بدون أسعار)' : 'Quick Area Estimator · No Prices Shown'}
          </span>
          <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
            {isAr ? 'احسب الكمية التي يحتاجها مكانك' : 'Estimate how much flooring you need'}
          </h2>
        </div>

        <div className="inline-flex rounded-xl border border-stone-200 bg-white p-1 self-start">
          <button
            type="button"
            onClick={() => setMode('dims')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              mode === 'dims' ? 'bg-stone-900 text-white' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            {isAr ? 'الطول × العرض' : 'L × W (m)'}
          </button>
          <button
            type="button"
            onClick={() => setMode('sqm')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              mode === 'sqm' ? 'bg-stone-900 text-white' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            {isAr ? 'المساحة بالمتر²' : 'Total sqm'}
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-6 items-start">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {mode === 'dims' ? (
            <>
              <label className="block">
                <span className="text-xs font-semibold text-stone-700">
                  {isAr ? 'الطول (متر)' : 'Room Length (meters)'}
                </span>
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={length}
                  onChange={e => setLength(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm font-mono text-stone-900 focus:border-[#E5A924] focus:outline-none focus:ring-2 focus:ring-[#E5A924]/25"
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-stone-700">
                  {isAr ? 'العرض (متر)' : 'Room Width (meters)'}
                </span>
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={width}
                  onChange={e => setWidth(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm font-mono text-stone-900 focus:border-[#E5A924] focus:outline-none focus:ring-2 focus:ring-[#E5A924]/25"
                />
              </label>
            </>
          ) : (
            <label className="block sm:col-span-2">
              <span className="text-xs font-semibold text-stone-700">
                {isAr ? 'المساحة الإجمالية (متر مربع)' : 'Total Floor Area (sqm)'}
              </span>
              <input
                type="number"
                min="0"
                step="0.5"
                value={directSqm}
                onChange={e => setDirectSqm(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm font-mono text-stone-900 focus:border-[#E5A924] focus:outline-none focus:ring-2 focus:ring-[#E5A924]/25"
              />
            </label>
          )}

          <label className="block">
            <span className="text-xs font-semibold text-stone-700">
              {isAr ? 'نوع الأرضية والتركيب' : 'Flooring Type & Pattern'}
            </span>
            <select
              value={materialId}
              onChange={e => setMaterialId(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#E5A924] focus:outline-none focus:ring-2 focus:ring-[#E5A924]/25"
            >
              {MATERIALS.map(m => (
                <option key={m.id} value={m.id}>
                  {isAr ? m.labelAr : m.labelEn} (+{Math.round(m.buffer * 100)}%)
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-stone-700">
              {isAr ? 'الإمارة / موقع التوصيل' : 'Delivery Emirate'}
            </span>
            <select
              value={emirate}
              onChange={e => setEmirate(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#E5A924] focus:outline-none focus:ring-2 focus:ring-[#E5A924]/25"
            >
              {EMIRATES.map(em => (
                <option key={em} value={em}>{em}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="rounded-2xl bg-stone-950 p-5 sm:p-6 text-white">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E5A924]">
            {isAr ? 'التغطية المقترحة' : 'Recommended Coverage'}
          </p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-serif text-4xl font-semibold text-white">{calc.orderSqm}</span>
            <span className="font-mono text-sm text-stone-300">{isAr ? 'م²' : 'sqm'}</span>
          </div>
          <p className="mt-1.5 text-xs text-stone-400 leading-relaxed">
            {isAr
              ? `المساحة الصافية ${calc.netSqm} م² + هامش قص ${calc.extraSqm} م² (${calc.bufferPct}%). أرسل لنا الرقم لتأكيد عدد الكراتين الدقيق وعرض السعر المخصص.`
              : `Net area ${calc.netSqm} sqm + ${calc.extraSqm} sqm cutting buffer (${calc.bufferPct}%). Send this to our team to confirm exact box count and a tailored quote.`}
          </p>

          <div className="mt-4 flex flex-col gap-2.5">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-xs font-bold text-white hover:bg-emerald-600 transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{isAr ? 'أرسل الحساب عبر واتساب لعرض سعر' : 'Send to WhatsApp for Custom Quote'}</span>
            </a>
            {onOpenQuote && (
              <button
                type="button"
                onClick={() => onOpenQuote(`${selected.labelEn} — ~${calc.orderSqm} sqm (${emirate})`)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/20 transition"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#E5A924]" />
                <span>{isAr ? 'طلب صندوق عينات مجاني' : 'Request Free Sample Box'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
