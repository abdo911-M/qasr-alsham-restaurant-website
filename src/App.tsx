import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { Specialties } from './components/Specialties';
import { MenuSection } from './components/MenuSection';
import { AboutSection } from './components/AboutSection';
import { ContactLocation } from './components/ContactLocation';
import { Footer } from './components/Footer';
import { DishModal } from './components/DishModal';
import { MenuItem, RESTAURANT_INFO } from './data/restaurantData';
import { Phone, MessageCircle } from 'lucide-react';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  const handleSelectCategoryFromSpecialties = (categoryId: string) => {
    setActiveCategory(categoryId);
    // Smoothly scroll to menu
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1E2922] flex flex-col font-tajawal selection:bg-[#C8A251]/20 selection:text-[#0A1F15]">
      {/* Top Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Restaurant Value Pillars Strip */}
        <TrustStrip />

        {/* 3. Featured Specialties (Grills, Tagines, Mezze, Desserts) */}
        <Specialties onSelectCategory={handleSelectCategoryFromSpecialties} />

        {/* 4. Experimental Prototype Menu with Card Layout & Filtering */}
        <MenuSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectDish={(dish) => setSelectedDish(dish)}
        />

        {/* 5. Authentic About Section */}
        <AboutSection />

        {/* 6. Location & Contact with Working Phone and Google Maps */}
        <ContactLocation />
      </main>

      {/* Footer with Mandatory Disclaimer */}
      <Footer />

      {/* Dish Detail Modal */}
      <DishModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
      />

      {/* Floating Quick Action for Mobile Call (Fixed bottom-left) */}
      <aside aria-label="أزرار التواصل السريع" className="fixed bottom-5 left-5 z-30 flex flex-col gap-2.5 sm:hidden">
        <a
          href={RESTAURANT_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg active:scale-95 transition-transform"
          aria-label="تواصل عبر واتساب"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
        <a
          href={`tel:${RESTAURANT_INFO.phoneRaw}`}
          className="w-12 h-12 rounded-full bg-[#C8A251] text-[#0A1F15] flex items-center justify-center shadow-lg active:scale-95 transition-transform"
          aria-label="اتصال هاتفي مباشر"
        >
          <Phone className="w-6 h-6" />
        </a>
      </aside>
    </div>
  );
}
