import React from 'react';
import { X, Phone, MessageCircle, Users, Check, Sparkles, ChefHat } from 'lucide-react';
import { MenuItem, RESTAURANT_INFO } from '../data/restaurantData';

interface DishModalProps {
  dish: MenuItem | null;
  onClose: () => void;
}

export const DishModal: React.FC<DishModalProps> = ({ dish, onClose }) => {
  if (!dish) return null;

  const whatsappInquiryUrl = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
    `السلام عليكم، أود الاستفسار عن توفر طبق "${dish.name}" في مطعم ${RESTAURANT_INFO.name}.`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-white rounded-2xl overflow-hidden shadow-2xl border border-[#E8DFC9] flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image */}
        <div className="relative h-64 sm:h-72 w-full bg-[#0A1F15] overflow-hidden shrink-0">
          <img
            src={dish.image}
            alt={dish.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 left-4 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white transition-colors cursor-pointer"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Badges and Title on Image */}
          <div className="absolute bottom-4 right-4 left-4 text-white">
            {dish.badge && (
              <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded bg-[#C8A251] text-[#0A1F15] mb-2 shadow-sm">
                {dish.badge}
              </span>
            )}
            <h3 className="text-2xl sm:text-3xl font-bold font-amiri text-white drop-shadow">
              {dish.name}
            </h3>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-[#1E2922]">
          {/* Portion specification */}
          <div className="flex items-center gap-2 text-sm text-[#8B6E2C] font-semibold bg-[#FAF7F2] p-3 rounded-lg border border-[#E8DFC9]">
            <Users className="w-4 h-4 text-[#C8A251] shrink-0" />
            <span>حجم الوجبة: {dish.portion}</span>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-sm font-bold text-[#0A1F15] mb-2 flex items-center gap-1.5">
              <ChefHat className="w-4 h-4 text-[#C8A251]" />
              <span>وصف الطبق وطريقة التحضير</span>
            </h4>
            <p className="text-sm sm:text-base text-[#4E6256] leading-relaxed">
              {dish.description}
            </p>
          </div>

          {/* Highlights */}
          {dish.highlights && dish.highlights.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-[#8B6E2C] uppercase tracking-wider mb-2">
                مميزات التحضير والمكونات
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {dish.highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-[#2A3F33]">
                    <Check className="w-4 h-4 text-[#C8A251] shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Pricing Disclaimer */}
          <div className="p-3 bg-[#FFFBF0] border border-[#EADBBD] rounded-lg text-xs text-[#8A6A24] leading-relaxed">
            <span className="font-bold">ملاحظة النموذج التجريبي:</span> الأسعار غير مدرجة في هذا العرض الأولي؛ وسيتم تثبيت قائمة الأسعار والأحجام المعتمدة فور موافقة إدارة المطعم.
          </div>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <a
              href={whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm shadow-md transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>استفسار عن الطبق عبر واتساب</span>
            </a>
            <a
              href={`tel:${RESTAURANT_INFO.phoneRaw}`}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#0A1F15] hover:bg-[#133223] text-[#FAF7F2] font-semibold text-sm transition-colors"
            >
              <Phone className="w-4 h-4 text-[#C8A251]" />
              <span>طلب بالهاتف ({RESTAURANT_INFO.phoneDisplay})</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
