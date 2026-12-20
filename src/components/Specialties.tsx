import React from 'react';
import { ArrowLeft, Sparkles, ChefHat } from 'lucide-react';
import { FEATURED_SPECIALTIES } from '../data/restaurantData';

interface SpecialtiesProps {
  onSelectCategory: (categoryId: string) => void;
}

export const Specialties: React.FC<SpecialtiesProps> = ({ onSelectCategory }) => {
  const categoryMap: Record<string, string> = {
    'spec-grills': 'grills',
    'spec-tagines': 'tagines',
    'spec-mezze': 'appetizers',
    'spec-desserts': 'desserts',
  };

  return (
    <section id="specialties" className="py-20 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#8B6E2C] tracking-wide mb-3">
            <ChefHat className="w-4 h-4 text-[#C8A251]" />
            <span>فنون الطهي والضيافة</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-amiri text-[#0A1F15] mb-4">
            أطباقنا المميزة في قصر الشام
          </h2>
          <p className="text-base text-[#4A5D52] leading-relaxed">
            نجمع لكم أروع النكهات العربية الأصيلة من المشويات المدخنة على الفحم والطواجن الفخارية الغنية بالمرق والمقبلات الشامية والحلويات الشرقية الطازجة.
          </p>
        </div>

        {/* 4 Specialties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURED_SPECIALTIES.map((spec) => {
            const targetCategory = categoryMap[spec.id] || 'all';

            return (
              <div
                key={spec.id}
                className="group flex flex-col bg-white rounded-xl overflow-hidden border border-[#E8DFC9] shadow-sm hover:shadow-xl hover:border-[#C8A251]/60 transition-all duration-300"
              >
                {/* Image slot with styled fallback container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A1F15]">
                  <img
                    src={spec.image}
                    alt={spec.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
                  
                  {/* Clean unboxed tag */}
                  <div className="absolute top-3 right-3 text-xs font-semibold text-[#FAF7F2] bg-[#0A1F15]/85 backdrop-blur-sm px-2.5 py-1 rounded">
                    {spec.tag}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold font-amiri text-[#0A1F15] mb-2 group-hover:text-[#8B6E2C] transition-colors">
                      {spec.title}
                    </h3>
                    <p className="text-sm text-[#4E6256] leading-relaxed mb-4">
                      {spec.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#F2EDE1]">
                    <div className="text-xs text-[#8B6E2C] font-medium mb-3">
                      {spec.dishesCount}
                    </div>
                    <button
                      onClick={() => onSelectCategory(targetCategory)}
                      className="w-full flex items-center justify-between text-xs font-bold text-[#0A1F15] bg-[#FAF7F2] group-hover:bg-[#C8A251] group-hover:text-[#0A1F15] py-2 px-3 rounded-md transition-all cursor-pointer"
                    >
                      <span>تصفح أطباق القسم</span>
                      <ArrowLeft className="w-3.5 h-3.5 transform group-hover:-translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
