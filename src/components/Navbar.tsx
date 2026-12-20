import React, { useState } from 'react';
import { Phone, Menu, X, Utensils } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#hero', label: 'الرئيسية' },
    { href: '#specialties', label: 'أطباقنا المميزة' },
    { href: '#menu', label: 'القائمة التجريبية' },
    { href: '#about', label: 'عن المطعم' },
    { href: '#contact', label: 'الموقع والتواصل' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0A1F15]/95 backdrop-blur-md border-b border-[#C8A251]/20 text-[#FAF7F2]">
      {/* Top Banner Notice for Review */}
      <div className="bg-[#133223] border-b border-[#C8A251]/15 px-4 py-1.5 text-xs text-center text-[#D8C7A3] flex items-center justify-center gap-2">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C8A251]"></span>
        <span>نموذج تجريبي أولي لمطعم قصر الشام — المدينة المنورة</span>
      </div>

      {/* Main Nav Container following Top Bar Contract: Zone 1 (Brand) - Zone 2 (Links) - Zone 3 (Action) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a href="#hero" className="flex items-center gap-3 whitespace-nowrap shrink-0 group">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#C8A251] to-[#997732] flex items-center justify-center text-[#0A1F15] shadow-md shadow-[#C8A251]/10 group-hover:scale-105 transition-transform">
            <Utensils className="w-5 h-5 text-[#0A1F15]" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-bold tracking-tight text-[#FAF7F2] font-amiri group-hover:text-[#E8D7A5] transition-colors">
              قصر الشام
            </span>
            <span className="text-[11px] text-[#C8A251] -mt-1 font-medium tracking-wide">
              المدينة المنورة · ممشى الهجرة
            </span>
          </div>
        </a>

        {/* Zone 2: 4-5 Nav Links */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#D8C7A3]">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#FAF7F2] hover:underline underline-offset-8 decoration-[#C8A251] transition-all whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action Controls */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <a
            href={`tel:${RESTAURANT_INFO.phoneRaw}`}
            className="flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-semibold text-[#0A1F15] bg-[#C8A251] hover:bg-[#D4AF37] active:bg-[#B8933E] rounded-md transition-all shadow-sm shadow-[#C8A251]/20 whitespace-nowrap shrink-0"
            title={`اتصال مباشر: ${RESTAURANT_INFO.phoneDisplay}`}
          >
            <Phone className="w-4 h-4 text-[#0A1F15]" />
            <span>اتصل الآن ({RESTAURANT_INFO.phoneDisplay})</span>
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex sm:hidden items-center gap-2">
          <a
            href={`tel:${RESTAURANT_INFO.phoneRaw}`}
            className="p-2 bg-[#C8A251] text-[#0A1F15] rounded-md"
            aria-label="اتصال سريع"
          >
            <Phone className="w-4 h-4" />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#FAF7F2] hover:text-[#C8A251] focus:outline-none"
            aria-label="القائمة"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#0D2419] border-t border-[#C8A251]/20 px-4 pt-3 pb-6 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-[#E8D7A5] hover:text-white border-b border-[#1A3828]"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <a
              href={`tel:${RESTAURANT_INFO.phoneRaw}`}
              className="w-full flex items-center justify-center gap-2 py-3 text-sm font-bold text-[#0A1F15] bg-[#C8A251] rounded-md"
            >
              <Phone className="w-4 h-4" />
              <span>اتصال مباشر ({RESTAURANT_INFO.phoneDisplay})</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
