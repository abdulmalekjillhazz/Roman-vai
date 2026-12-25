import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe, Menu, Phone, Sparkles, X } from 'lucide-react';
import { CLIENT_INFO } from '../../config/clientInfo.js';
import { HouseMonogram } from './BrandLogo.jsx';

export default function Navbar({ onOpenQuote }) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Check if we are on the homepage over the full-screen hero
  const isHome = pathname === '/';
  const isTransparent = isHome && !isScrolled;
  const isArabic = pathname?.startsWith('/ar');

  const switchHref = (() => {
    if (pathname === '/ar/spc-flooring-dubai') return '/product/spc-flooring';
    if (pathname === '/ar/lvt-flooring-dubai') return '/product/lvt-flooring';
    if (isArabic) return '/';
    if (pathname === '/product/lvt-flooring') return '/ar/lvt-flooring-dubai';
    return '/ar/spc-flooring-dubai';
  })();
  const switchLabel = isArabic ? 'English' : 'العربية';
  const switchTitle = isArabic ? 'Switch to English' : 'التبديل إلى العربية (UAE)';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const jumpToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else window.location.href = '/#contact';
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        isTransparent
          ? 'border-b border-white/10 bg-gradient-to-b from-black/85 via-black/40 to-transparent backdrop-blur-[2px] py-2 sm:py-3'
          : 'border-b border-stone-200/80 bg-brand-cream/95 backdrop-blur-xl shadow-[0_10px_30px_-5px_rgba(15,23,42,0.08)] py-0'
      }`}
    >
      <div className="relative z-30 mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:h-20 sm:gap-4 sm:px-6 lg:px-8">
        
        {/* Brand Identity / Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5 transition-transform hover:scale-[1.02] sm:gap-3">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-xl p-1 shadow-md transition-all sm:h-10 sm:w-10 ${
              isTransparent
                ? 'border border-[#E5A924]/50 bg-stone-950/80 shadow-black/50'
                : 'border border-amber-500/30 bg-stone-900'
            }`}
          >
            <HouseMonogram className="w-6 h-6 sm:w-7 sm:h-7" color="#E5A924" />
          </div>
          <div className="min-w-0">
            <span
              className={`block truncate font-sans text-[11px] font-extrabold uppercase tracking-[0.14em] transition-colors sm:text-base ${
                isTransparent ? 'text-white drop-shadow-sm' : 'text-stone-950'
              }`}
            >
              <span className="max-[359px]:hidden sm:hidden">CLASSICAL DECOR ID</span>
              <span className="hidden sm:inline">CLASSICAL DECOR ID</span>
            </span>
            <span
              className={`hidden font-sans text-[10px] tracking-wide transition-colors sm:inline sm:text-[11px] ${
                isTransparent ? 'text-stone-300' : 'text-stone-500'
              }`}
            >
              classicaldecorid • Architectural Surfaces
            </span>
          </div>
        </Link>

        {/* Action Controls & Navigation Pills */}
        <div className="hidden items-center gap-2 sm:flex sm:gap-3">
          
          {/* Portfolio Page Shortcut */}
          <Link
            href="/projects"
            className={`inline-flex min-h-10 sm:min-h-11 items-center justify-center rounded-xl px-2.5 py-2 text-[11px] font-semibold backdrop-blur-md transition-all active:scale-95 sm:px-4 sm:text-xs ${
              isTransparent
                ? 'border border-white/25 bg-white/10 text-white shadow-sm hover:border-[#E5A924] hover:bg-white/20'
                : 'border border-stone-200/90 bg-white/90 text-stone-800 shadow-xs hover:border-[#E5A924] hover:bg-stone-50'
            }`}
          >
            Portfolio
          </Link>

          {/* Language Switcher (EN / العربية) */}
          <Link
            href={switchHref}
            hrefLang={isArabic ? 'en-AE' : 'ar-AE'}
            lang={isArabic ? 'en' : 'ar'}
            title={switchTitle}
            aria-label={switchTitle}
            className={`inline-flex min-h-10 sm:min-h-11 items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-[11px] font-semibold backdrop-blur-md transition-all active:scale-95 sm:px-3.5 sm:text-xs ${
              isTransparent
                ? 'border border-[#E5A924]/50 bg-stone-950/60 text-[#F4C45A] shadow-sm hover:border-[#E5A924] hover:bg-stone-900/80'
                : 'border border-amber-400/70 bg-amber-50/90 text-amber-950 shadow-xs hover:border-[#E5A924] hover:bg-amber-100'
            }`}
          >
            <Globe className="h-3.5 w-3.5 shrink-0" />
            <span>{switchLabel}</span>
          </Link>

          {/* Contact Scroll Shortcut */}
          <button
            type="button"
            onClick={() => {
              jumpToContact();
            }}
            className={`inline-flex min-h-10 sm:min-h-11 items-center justify-center rounded-xl px-2.5 py-2 text-[11px] font-semibold backdrop-blur-md transition-all active:scale-95 sm:px-4 sm:text-xs ${
              isTransparent
                ? 'border border-white/25 bg-white/10 text-white shadow-sm hover:border-[#E5A924] hover:bg-white/20'
                : 'border border-stone-200/90 bg-stone-100/90 text-stone-800 shadow-xs hover:border-[#E5A924] hover:bg-stone-50'
            }`}
          >
            Contact
          </button>

          {/* Direct VIP Sample Box Quote Request Button */}
          <button
            type="button"
            onClick={() => onOpenQuote?.('VIP Material Sample Box Request')}
            className={`hidden md:inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-all active:scale-95 ${
              isTransparent
                ? 'btn-luxury-gold text-stone-950 shadow-lg'
                : 'bg-brand-gold text-stone-950 hover:bg-brand-goldHover shadow-sm'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Sample Box</span>
          </button>

          {/* Direct Phone Dial */}
          <a
            href={`tel:+${CLIENT_INFO.whatsappNumber.replace(/\D/g, '')}`}
            className={`inline-flex min-h-10 sm:min-h-11 items-center gap-1 rounded-xl px-2.5 py-2 text-[11px] font-mono font-medium transition active:scale-95 sm:gap-1.5 sm:px-3 sm:text-xs ${
              isTransparent
                ? 'border border-white/20 bg-white/10 text-stone-200 hover:text-[#E5A924] hover:bg-white/20'
                : 'border border-stone-200/90 bg-stone-100/90 text-stone-800 hover:text-amber-700 hover:bg-stone-50'
            }`}
          >
            <Phone className={`h-3.5 w-3.5 ${isTransparent ? 'text-[#E5A924]' : 'text-stone-500'}`} />
            <span className="font-semibold hidden sm:inline">{CLIENT_INFO.phoneDisplay}</span>
            <span className="font-semibold sm:hidden">Call</span>
          </a>
        </div>

        {/* Compact mobile actions: keep the header calm while preserving every key action. */}
        <div className="flex items-center gap-1.5 sm:hidden">
          <Link
            href={switchHref}
            hrefLang={isArabic ? 'en-AE' : 'ar-AE'}
            lang={isArabic ? 'en' : 'ar'}
            aria-label={switchTitle}
            className={`inline-flex h-10 items-center justify-center gap-1 rounded-xl border px-2.5 text-[11px] font-bold transition active:scale-95 ${
              isTransparent
                ? 'border-[#E5A924]/50 bg-stone-950/60 text-[#F4C45A]'
                : 'border-amber-400/70 bg-amber-50 text-amber-950'
            }`}
          >
            <span>{isArabic ? 'EN' : 'عربي'}</span>
          </Link>
          <a
            href={`tel:+${CLIENT_INFO.whatsappNumber.replace(/\D/g, '')}`}
            aria-label="Call Classical Decor ID"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition active:scale-95 ${
              isTransparent ? 'border-white/25 bg-white/10 text-white' : 'border-stone-200/90 bg-white/90 text-stone-800'
            }`}
          >
            <Phone className={isTransparent ? 'text-[#E5A924]' : 'text-stone-500'} size={16} />
          </a>
          <button
            type="button"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(value => !value)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition active:scale-95 ${
              isTransparent ? 'border-white/25 bg-white/10 text-white' : 'border-stone-200/90 bg-white/90 text-stone-800'
            }`}
          >
            {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

      </div>

      {isMenuOpen && (
        <>
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setIsMenuOpen(false)}
            className="fixed inset-0 z-0 bg-stone-950/20 sm:hidden"
          />
          <div className="mobile-nav-panel absolute inset-x-3 top-[4.5rem] z-20 rounded-2xl border border-stone-300 bg-[#FAF6EE] p-2 text-stone-900 shadow-[0_24px_60px_-18px_rgba(15,23,42,0.55)] sm:hidden">
            <div className="border-b border-stone-200 px-3 pb-2 pt-1">
              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-amber-800">Classical Decor ID</span>
              <p className="mt-1 text-xs text-stone-500">Architectural surfaces · Dubai & UAE</p>
            </div>
            <Link href="/projects" className="mobile-nav-item mt-2 flex min-h-12 items-center rounded-xl px-3 text-sm font-semibold">Portfolio</Link>
            <Link href="/guides" className="mobile-nav-item flex min-h-12 items-center rounded-xl px-3 text-sm font-semibold">Flooring Guides</Link>
            <Link
              href={switchHref}
              hrefLang={isArabic ? 'en-AE' : 'ar-AE'}
              lang={isArabic ? 'en' : 'ar'}
              className="mobile-nav-item flex min-h-12 items-center justify-between rounded-xl px-3 text-sm font-semibold text-amber-900"
            >
              <span>{switchLabel}</span>
              <Globe className="h-4 w-4 text-amber-700" />
            </Link>
            <button type="button" onClick={() => { onOpenQuote?.('VIP Material Sample Box Request'); setIsMenuOpen(false); }} className="mobile-nav-item flex min-h-12 w-full items-center rounded-xl px-3 text-left text-sm font-semibold">Request sample box</button>
            <button type="button" onClick={jumpToContact} className="mobile-nav-item flex min-h-12 w-full items-center rounded-xl px-3 text-left text-sm font-semibold">Contact trade desk</button>
          </div>
        </>
      )}
    </header>
  );
}
