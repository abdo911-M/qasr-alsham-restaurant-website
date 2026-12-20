import React, { useState } from 'react';
import { Search, Info, Users, ArrowUpRight, Sparkles, Filter } from 'lucide-react';
import { PROTOTYPE_MENU_ITEMS, MENU_CATEGORIES, MenuItem } from '../data/restaurantData';

interface MenuSectionProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  onSelectDish: (dish: MenuItem) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  activeCategory,
  onCategoryChange,
  onSelectDish,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter items
  const filteredItems = PROTOTYPE_MENU_ITEMS.filter((item) => {
    const matchesCategory =
      activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="menu" className="py-20 bg-[#F4EFE6] border-t border-[#E5DAC6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EADBBD] text-xs font-bold text-[#7A5B1D] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#A37B24]" />
            <span>معاينة القائمة الاستعراضية</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-amiri text-[#0A1F15] mb-4">
            قائمة طعام تجريبية
          </h2>
          <p className="text-base text-[#4E6256] leading-relaxed">
            نماذج مختارة من أطباق قصر الشام المقترحة لتجربة التصميم وطريقة العرض، مع إمكانية تحديث وإضافة كافة الأصناف والأسعار المعتمدة لاحقاً.
          </p>
        </div>

        {/* Prototype Disclaimer Banner */}
        <div className="mb-10 p-4 rounded-xl bg-white border border-[#E0D2B8] shadow-sm flex items-start gap-3.5 max-w-3xl mx-auto">
          <div className="p-2 rounded-lg bg-[#FAF4E6] text-[#9A7326] shrink-0">
            <Info className="w-5 h-5" />
          </div>
          <div className="text-xs sm:text-sm text-[#54685C] leading-relaxed">
            <span className="font-bold text-[#0A1F15] block mb-0.5">
              ملاحظة مهمة للعرض والمراجعة:
            </span>
            هذه القائمة هي نموذج تجريبي لاختبار تجربة التصفح؛ ولم يتم إدراج أسعار افتراضية التزاماً بالدقة والمصداقية، وسيتم استبدالها بالقائمة والأسعار الرسمية المعتمدة من صاحب المطعم.
          </div>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="space-y-6 mb-12">
          {/* Search Input */}
          <div className="max-w-md mx-auto relative">
            <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-[#8B6E2C]">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن طبق أو مكوّن (مثال: كباب، طاجن، كنافة...)"
              className="w-full pr-10 pl-4 py-2.5 bg-white border border-[#D8C7A3] rounded-lg text-sm text-[#0A1F15] placeholder-[#8A9C91] focus:outline-none focus:ring-2 focus:ring-[#C8A251] focus:border-transparent shadow-xs transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 left-0 pl-3 flex items-center text-xs text-[#8A9C91] hover:text-[#0A1F15]"
              >
                مسح
              </button>
            )}
          </div>

          {/* Category Tabs (Segmented control button elements per constitution) */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {MENU_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => onCategoryChange(cat.id)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#0A1F15] text-[#FAF7F2] shadow-md border border-[#C8A251]/40'
                      : 'bg-white text-[#4A5D52] hover:bg-[#FAF4E6] hover:text-[#0A1F15] border border-[#E0D2B8]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dish Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-[#E0D2B8] p-8">
            <p className="text-base text-[#4E6256] mb-3">
              لم نعثر على أطباق تطابق بحثك "{searchQuery}"
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                onCategoryChange('all');
              }}
              className="text-xs font-bold text-[#8B6E2C] hover:underline"
            >
              عرض جميع الأطباق التجريبية
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredItems.map((dish) => (
              <div
                key={dish.id}
                onClick={() => onSelectDish(dish)}
                className="group flex flex-col bg-white rounded-xl overflow-hidden border border-[#E8DFC9] hover:border-[#C8A251] shadow-xs hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A1F15]">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>
                  
                  {dish.badge && (
                    <div className="absolute top-3 right-3 text-[11px] font-bold text-[#0A1F15] bg-[#C8A251] px-2.5 py-0.5 rounded shadow-xs">
                      {dish.badge}
                    </div>
                  )}

                  <div className="absolute bottom-2.5 right-3 left-3 text-xs text-white/90 flex items-center justify-between">
                    <span className="flex items-center gap-1 bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded">
                      <Users className="w-3 h-3 text-[#C8A251]" />
                      <span>{dish.portion}</span>
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold font-amiri text-[#0A1F15] mb-2 group-hover:text-[#8B6E2C] transition-colors">
                      {dish.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4E6256] leading-relaxed line-clamp-3 mb-4">
                      {dish.description}
                    </p>
                  </div>

                  {/* Highlights list */}
                  <div className="pt-3 border-t border-[#F2EDE1] flex items-center justify-between">
                    <div className="flex flex-wrap gap-1 text-[11px] text-[#8B6E2C] font-medium">
                      {dish.highlights.slice(0, 2).map((h, i) => (
                        <span key={i} className="bg-[#FAF7F2] px-2 py-0.5 rounded">
                          {h}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectDish(dish);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0A1F15] hover:text-[#8B6E2C] group-hover:translate-x-[-2px] transition-all"
                    >
                      <span>تفاصيل الطبق</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#C8A251]" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
