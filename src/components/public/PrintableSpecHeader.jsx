'use client';

import React from 'react';

export default function PrintableSpecHeader({ sku }) {
  return (
    <div className="hidden print:flex items-center justify-between border-b-2 border-[#141414] pb-4 mb-6">
      <div>
        <div className="font-serif text-2xl font-bold tracking-tight text-[#141414]">
          CLASSICAL DECOR ID
        </div>
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-800">
          Architectural Surfaces Specification Sheet · Dubai, UAE
        </div>
      </div>
      <div className="text-right font-sans text-[11px] text-stone-700 leading-relaxed">
        <div>https://classicaldecorid.com</div>
        <div>contact@classicaldecorid.com · +971 543 532 585</div>
        {sku && <div className="font-mono font-semibold text-[#141414]">Ref: {sku}</div>}
      </div>
    </div>
  );
}
