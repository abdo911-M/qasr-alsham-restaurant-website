import React from 'react';
import { Heart, ShieldCheck, Sparkles, Utensils, Award, Users } from 'lucide-react';
import { RESTAURANT_IMAGES } from '../data/restaurantData';

export const AboutSection: React.FC = () => {
  const values = [
    {
      title: 'أجواء عائلية رحبة',
      desc: 'جلسات مريحة وخصوصية مصممة لتجمع أفراد العائلة والأصدقاء في راحة وهدوء يليق بأهل المدينة وزوارها.',
      icon: Users,
    },
    {
      title: 'لحوم طازجة وشواء متقن',
      desc: 'اختيار يومي لأجود المكونات واللحوم مع التتبيل المتوازن والشواء على الجمر الطبيعي لضمان النكهة والنداوة.',
      icon: Utensils,
    },
    {
      title: 'أصالة النكهة والضيافة',
      desc: 'نستحضر عبق الريحان ودفء الأطباق الشرقية والمغربية في تقديم يجمع عراقة المذاق مع النظافة والاهتمام بأدق التفاصيل.',
      icon: Heart,
    },
  ];

  return (
    <section id="about" className="py-20 bg-[#0A1F15] text-[#FAF7F2] relative overflow-hidden">
      {/* Decorative ambient backdrop */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C8A251]/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#163828]/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#C8A251] bg-[#143B28] px-3.5 py-1.5 rounded-full border border-[#C8A251]/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ضيافة مدينية بنكهة شرقية أصيلة</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-amiri leading-tight text-[#FAF7F2]">
              عن مطعم <span className="text-[#C8A251]">قصر الشام</span>
            </h2>

            <p className="text-base sm:text-lg text-[#D8C7A3] leading-relaxed">
              على ممشى الهجرة النابض بالحياة في المدينة المنورة، يقدّم مطعم <strong className="text-white font-semibold">قصر الشام</strong> مفهوماً مميزاً لتناول الطعام العائلي يرتكز على حُسن الوفادة وتقديم أشهى المشويات الطازجة والطواجن الفخارية الغنية.
            </p>

            <p className="text-sm sm:text-base text-[#B0A48A] leading-relaxed">
              نستلهم في <strong className="text-[#E0CEAA]">"قصر الشام"</strong> عراقة المائدة الشامية الأصيلة وما تحمله من كرم وضيافة، لتعكس روح الدفء والبهجة التي تغمر كل طاولة تجتمع عليها العائلة. هنا تلتقي مهارة الشواء على الفحم مع الصبر في طهي الطواجن الشرقية لتقديم وجبة شهية تليق بضيوفنا الكرام.
            </p>

            {/* Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {values.map((v, i) => {
                const Icon = v.icon;
                return (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-[#0F2B1D] border border-[#C8A251]/20 hover:border-[#C8A251]/50 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#19432E] flex items-center justify-center text-[#C8A251] mb-3">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-white mb-1.5">{v.title}</h3>
                    <p className="text-xs text-[#A8BAAF] leading-relaxed">{v.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Image Composition Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative gold frame */}
              <div className="absolute -inset-2.5 rounded-2xl border border-[#C8A251]/30 -rotate-1 hidden sm:block"></div>
              
              <div className="relative rounded-xl overflow-hidden border border-[#C8A251]/40 shadow-2xl bg-[#0D2419]">
                <img
                  src={RESTAURANT_IMAGES.hero}
                  alt="أجواء المائدة في مطعم قصر الشام"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="p-5 bg-gradient-to-t from-[#0A1F15] to-[#0D261A] text-center border-t border-[#C8A251]/20">
                  <span className="text-xs text-[#C8A251] font-bold block mb-1">
                    المدينة المنورة · ممشى الهجرة
                  </span>
                  <p className="text-xs text-[#D8C7A3]">
                    نرحب بالعائلات والزوار يومياً من بعد الظهر حتى منتصف الليل
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
