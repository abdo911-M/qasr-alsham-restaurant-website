import React from 'react';
import { Phone, MapPin, ChevronDown, UtensilsCrossed, Sparkles } from 'lucide-react';
import { RESTAURANT_INFO, RESTAURANT_IMAGES } from '../data/restaurantData';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-[90vh] lg:min-h-[85vh] flex items-center justify-center overflow-hidden bg-[#0A1F15]">
      {/* Background Hero Image with Measured Scrim for legibility (Frontend Design Rule: 4.5:1 contrast) */}
      <div className="absolute inset-0 z-0">
        <img
          src={RESTAURANT_IMAGES.hero}
          alt="مائدة فاخرة من مشويات وطواجن قصر الشام بالمدينة المنورة"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105 transform motion-safe:animate-pulse-subtle filter brightness-90"
        />
        {/* Measured dark emerald & warm charcoal gradient scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#081810] via-[#0A1F15]/80 to-[#0A1F15]/65"></div>
        {/* Subtle radial luxury glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(6,18,12,0.85)_100%)]"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center text-[#FAF7F2]">
        {/* City and Address trust kicker */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#133223]/90 border border-[#C8A251]/30 text-xs sm:text-sm text-[#E0CEAA] mb-6 shadow-sm backdrop-blur-sm">
          <MapPin className="w-4 h-4 text-[#C8A251]" />
          <span>المدينة المنورة · ممشى الهجرة (مقابل أسواق التميمي)</span>
        </div>

        {/* Primary Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-amiri tracking-wide leading-tight sm:leading-snug text-[#FAF7F2] max-w-4xl mx-auto mb-6 drop-shadow-md">
          قصر الشام <span className="text-[#C8A251] block sm:inline">— مذاق يجمع العائلة</span>
        </h1>

        {/* Editorial Subtitle */}
        <p className="text-base sm:text-lg lg:text-xl text-[#D8C7A3] max-w-2xl mx-auto leading-relaxed mb-10 font-normal">
          أشهى المشويات المحضّرة على جمر الفحم الطبيعي، والطواجن الفخارية الغنية بنكهات المشرق والمغرب، في أجواء عائلية راقية تحتفي بكرم الضيافة في رحاب طيبة الطيبة.
        </p>

        {/* Action Buttons: 3 clear, distinct actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto">
          {/* Working Phone Call Button */}
          <a
            href={`tel:${RESTAURANT_INFO.phoneRaw}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#C8A251] hover:bg-[#D4AF37] active:bg-[#B8933E] text-[#0A1F15] font-bold text-base shadow-lg shadow-[#C8A251]/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
          >
            <Phone className="w-5 h-5 text-[#0A1F15]" />
            <span>اتصال مباشر: {RESTAURANT_INFO.phoneDisplay}</span>
          </a>

          {/* View Menu Button */}
          <a
            href="#specialties"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#143B28]/85 hover:bg-[#1A4C34] text-[#FAF7F2] border border-[#C8A251]/40 hover:border-[#C8A251] font-semibold text-base transition-all whitespace-nowrap"
          >
            <UtensilsCrossed className="w-5 h-5 text-[#C8A251]" />
            <span>استعراض الأطباق</span>
          </a>
        </div>

        {/* Scroll down prompt */}
        <div className="mt-14 hidden md:flex flex-col items-center justify-center gap-1 text-[#C8A251]/80 hover:text-[#C8A251] transition-colors">
          <a href="#specialties" className="text-xs font-medium flex flex-col items-center gap-1">
            <span>اكتشف أطباقنا المميزة</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};
