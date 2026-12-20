import React from 'react';
import { Flame, CookingPot, Users, MapPin } from 'lucide-react';

export const TrustStrip: React.FC = () => {
  const highlights = [
    {
      icon: MapPin,
      title: 'موقع حيوي ومميز',
      subtitle: 'ممشى الهجرة، مقابل أسواق التميمي',
    },
    {
      icon: Flame,
      title: 'مشويات على الفحم الطبيعي',
      subtitle: 'لحوم طازجة يومياً وتتبيلة خاصة',
    },
    {
      icon: CookingPot,
      title: 'طواجن فخار أصيلة',
      subtitle: 'طهي بطيء يركّز النكهة والرائحة',
    },
    {
      icon: Users,
      title: 'جلسات عائلية مريحة',
      subtitle: 'خصوصية وراحة تليق بالعائلة',
    },
  ];

  return (
    <div className="bg-[#0D2419] border-y border-[#C8A251]/20 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-3.5 group p-2 rounded-lg hover:bg-[#143224]/50 transition-colors"
              >
                <div className="w-11 h-11 shrink-0 rounded-lg bg-[#163828] border border-[#C8A251]/30 flex items-center justify-center text-[#C8A251] group-hover:scale-105 group-hover:border-[#C8A251] transition-all">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm sm:text-base font-bold text-[#FAF7F2] truncate">
                    {item.title}
                  </span>
                  <span className="text-xs text-[#C8A251]/80 truncate">
                    {item.subtitle}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
