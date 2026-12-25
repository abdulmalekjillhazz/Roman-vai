'use client';

import React from 'react';
import { Printer } from 'lucide-react';

export default function PrintSpecButton({ label = 'Save Spec Sheet (PDF)', className = '' }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={`print:hidden inline-flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-800 shadow-2xs transition hover:border-[#E5A924] hover:bg-amber-50/50 active:scale-95 ${className}`}
    >
      <Printer className="w-3.5 h-3.5 text-amber-800" />
      <span>{label}</span>
    </button>
  );
}
