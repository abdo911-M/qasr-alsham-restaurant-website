import React, { useState } from 'react';
import { Phone, MapPin, Copy, Check, Clock, MessageCircle, Navigation, Compass } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export const ContactLocation: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(RESTAURANT_INFO.phoneRaw);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-20 bg-[#FAF7F2] border-t border-[#E8DFC9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#8B6E2C] tracking-wide mb-3">
            <Compass className="w-4 h-4 text-[#C8A251]" />
            <span>تفضّل بزيارتنا أو اتصل بنا</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-amiri text-[#0A1F15] mb-4">
            الموقع والتواصل
          </h2>
          <p className="text-base text-[#4E6256] leading-relaxed">
            يسعدنا استقبالكم في فرعنا بالمدينة المنورة على ممشى الهجرة، أو الرد على استفساراتكم وحجوزاتكم مباشرة عبر الهاتف أو تطبيق واتساب.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details Card (Left / 5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white rounded-2xl p-6 sm:p-8 border border-[#E0D2B8] shadow-sm">
            <div className="space-y-6">
              <h3 className="text-xl font-bold font-amiri text-[#0A1F15] pb-3 border-b border-[#F2EDE1]">
                بيانات التواصل الرسمية
              </h3>

              {/* Address */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#FAF4E6] border border-[#E0D2B8] flex items-center justify-center text-[#8B6E2C] shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#8B6E2C] block mb-1">
                    العنوان المعتمد
                  </span>
                  <p className="text-sm font-semibold text-[#0A1F15] leading-relaxed">
                    {RESTAURANT_INFO.address}
                  </p>
                  <span className="text-xs text-[#6B7E73] block mt-1">
                    (ممشى الهجرة الشهير، بالجهة المقابلة لأسواق التميمي)
                  </span>
                </div>
              </div>

              {/* Phone call & copy */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#FAF4E6] border border-[#E0D2B8] flex items-center justify-center text-[#8B6E2C] shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <span className="text-xs font-bold text-[#8B6E2C] block mb-1">
                    رقم الهاتف للاتصال والطلبات
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                      className="text-base sm:text-lg font-bold text-[#0A1F15] hover:text-[#8B6E2C] transition-colors dir-ltr font-mono"
                      dir="ltr"
                    >
                      {RESTAURANT_INFO.phoneRaw}
                    </a>
                    <button
                      onClick={handleCopyPhone}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#4A5D52] hover:text-[#0A1F15] bg-[#FAF7F2] hover:bg-[#EADBBD] rounded border border-[#E0D2B8] transition-colors cursor-pointer"
                      title="نسخ الرقم"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">تم النسخ</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>نسخ</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#FAF4E6] border border-[#E0D2B8] flex items-center justify-center text-[#8B6E2C] shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#8B6E2C] block mb-1">
                    أوقات العمل المقترحة
                  </span>
                  <p className="text-sm font-semibold text-[#0A1F15]">
                    {RESTAURANT_INFO.hours}
                  </p>
                  <span className="text-xs text-[#6B7E73]">
                    نستقبل الأفراد والعائلات طوال أيام الأسبوع
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="pt-8 space-y-3">
              <a
                href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl bg-[#0A1F15] hover:bg-[#143B28] text-white font-bold text-sm shadow-md transition-all active:scale-[0.99]"
              >
                <Phone className="w-4 h-4 text-[#C8A251]" />
                <span>اتصال هاتفي مباشر ({RESTAURANT_INFO.phoneDisplay})</span>
              </a>

              <a
                href={RESTAURANT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm shadow-sm transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>محادثة واتساب فورية</span>
              </a>
            </div>
          </div>

          {/* Map Preview & Location Details Card (Right / 7 columns) */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-white rounded-2xl border border-[#E0D2B8] overflow-hidden shadow-sm">
            {/* Visual map preview block */}
            <div className="relative h-72 sm:h-80 bg-[#0D2419] overflow-hidden group">
              {/* Stylized dark cartographic illustration */}
              <div className="absolute inset-0 bg-[#0A1F15] opacity-95">
                {/* Subtle map grid vector lines */}
                <svg className="w-full h-full opacity-25" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#C8A251" strokeWidth="0.75" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>

              {/* Road & Landmark representation */}
              <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                <div className="relative z-10 max-w-md p-6 rounded-2xl bg-[#0A1F15]/90 border border-[#C8A251]/40 backdrop-blur-md shadow-xl text-white">
                  <div className="w-12 h-12 mx-auto rounded-full bg-[#C8A251] text-[#0A1F15] flex items-center justify-center mb-3 shadow-lg shadow-[#C8A251]/30">
                    <MapPin className="w-6 h-6 animate-bounce" />
                  </div>
                  <h4 className="text-xl font-bold font-amiri text-[#FAF7F2] mb-1">
                    قصر الشام — المدينة المنورة
                  </h4>
                  <p className="text-xs sm:text-sm text-[#D8C7A3]">
                    ممشى الهجرة (مقابل أسواق التميمي)
                  </p>
                </div>
              </div>

              {/* Mamsha Al-Hijrah Street tag */}
              <div className="absolute bottom-3 right-3 text-[11px] font-medium text-[#C8A251] bg-[#0A1F15]/80 px-2.5 py-1 rounded border border-[#C8A251]/30">
                طريق الهجرة · المدينة المنورة
              </div>
            </div>

            {/* Bottom details in map card */}
            <div className="p-6 bg-[#FAF7F2] border-t border-[#E8DFC9] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-[#54685C] space-y-1 text-center sm:text-right">
                <div className="font-bold text-[#0A1F15] flex items-center justify-center sm:justify-start gap-1">
                  <Navigation className="w-3.5 h-3.5 text-[#C8A251]" />
                  <span>إرشادات الوصول السريع:</span>
                </div>
                <p>
                  يمكن الوصول بسهولة عبر طريق الهجرة باتجاه ممشى المشاة، مقابل مجمع أسواق التميمي مباشرة مع توفر مواقف سيارات قريبة.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
