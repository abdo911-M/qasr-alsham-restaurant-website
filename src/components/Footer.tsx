import React from 'react';
import { Phone, Utensils } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#07170F] text-[#FAF7F2] border-t border-[#C8A251]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#C8A251] flex items-center justify-center text-[#07170F]">
                <Utensils className="w-5 h-5" />
              </div>
              <span className="text-2xl font-bold font-amiri text-white tracking-wide">
                قصر الشام
              </span>
            </div>
            <p className="text-sm text-[#A8BAAF] leading-relaxed max-w-sm">
              مطعم شرقي عائلي في المدينة المنورة يقدّم أشهى المشويات على الفحم الطبيعي والطواجن الفخارية بطيئة الطهي في أجواء ضيافة راقية.
            </p>
            <div className="text-xs text-[#C8A251] font-medium">
              المدينة المنورة · ممشى الهجرة (مقابل أسواق التميمي)
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white border-b border-[#1A3828] pb-2">
              روابط سريعة
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#D8C7A3]">
              <li>
                <a href="#hero" className="hover:text-white transition-colors">
                  الصفحة الرئيسية
                </a>
              </li>
              <li>
                <a href="#specialties" className="hover:text-white transition-colors">
                  أطباقنا المميزة
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-white transition-colors">
                  القائمة التجريبية
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  عن قصر الشام
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  الموقع والتواصل
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-sm font-bold text-white border-b border-[#1A3828] pb-2">
              التواصل المباشر
            </h4>
            <div className="space-y-2 text-xs sm:text-sm text-[#D8C7A3]">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C8A251] shrink-0" />
                <a
                  href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                  className="hover:text-[#C8A251] font-mono dir-ltr"
                  dir="ltr"
                >
                  {RESTAURANT_INFO.phoneRaw}
                </a>
              </div>
              <p className="text-xs text-[#8FA597] pt-2">
                ساعات الاستقبال: {RESTAURANT_INFO.hours}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal Notice / Mandatory Disclaimer */}
        <div className="pt-8 border-t border-[#143223] text-center space-y-2">
          {/* USER REQUIRED DISCLAIMER */}
          <div className="inline-block px-4 py-2 rounded-lg bg-[#0F281B] border border-[#C8A251]/30 text-xs font-semibold text-[#D8C7A3]">
            نموذج تجريبي غير رسمي — يحتاج إلى موافقة المطعم قبل النشر
          </div>

          <p className="text-[11px] text-[#6E8275]">
            تم إعداد هذا النموذج المبدئي كعرض تقديمي لتطوير موقع إلكتروني احترافي لمطعم قصر الشام بالمدينة المنورة.
          </p>
        </div>
      </div>
    </footer>
  );
};
