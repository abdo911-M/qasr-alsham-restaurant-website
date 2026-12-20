<div dir="rtl">

# موقع مطعم قصر الشام — المدينة المنورة

**نسخة تجريبية (Demo):** هذا الموقع نموذج من أعمالي، وليس مشروعاً طلبه المطعم أو وافق عليه. يظهر داخل الموقع التنبيه: «نموذج تجريبي غير رسمي — يحتاج إلى موافقة المطعم قبل النشر».

**Live demo / المعاينة المباشرة:** https://abdo911-m.github.io/qasr-alsham-restaurant-website/

</div>

## نبذة عن المشروع

موقع تعريفي عربي (من اليمين إلى اليسار) لمطعم «قصر الشام» في المدينة المنورة. يعرض هوية المطعم وقائمته ومميزاته ومعلومات التواصل والموقع، وهو مصمم ليعمل بشكل جيد على الجوال والكمبيوتر.

## المميزات الرئيسية

- واجهة عربية بالكامل باتجاه RTL وتصميم متجاوب مع الشاشات المختلفة.
- قسم رئيسي (Hero) يعرّف بالمطعم مع أزرار للاتصال وواتساب.
- عرض الأطباق المميزة (المشويات، الطواجن، المقبلات، الحلويات).
- قائمة طعام مقسمة إلى فئات مع إمكانية التصفية، ونافذة تفاصيل لكل طبق.
- قسم «عن المطعم» يعرض مميزاته.
- قسم التواصل والموقع: العنوان، أوقات العمل، رقم الهاتف، وزر واتساب.
- تنبيه واضح بأن الموقع نموذج تجريبي غير رسمي.

## التقنيات المستخدمة

- React 19 وTypeScript
- Vite
- Tailwind CSS 4
- Motion للحركات
- Lucide React للأيقونات

## التشغيل محلياً

المتطلبات: Node.js (إصدار حديث يدعم Vite 8).

```bash
git clone https://github.com/abdo911-M/qasr-alsham-restaurant-website.git
cd qasr-alsham-restaurant-website
npm install --legacy-peer-deps
npm run dev
```

ثم افتح: http://localhost:3000/qasr-alsham-restaurant-website/

ملاحظة: `npm install` يحتاج الخيار `--legacy-peer-deps` بسبب تعارض في إصدارات الحزم بين `vite` و`esbuild`.

لبناء نسخة الإنتاج:

```bash
npm run build
```

## النشر

الموقع منشور مجاناً على GitHub Pages من فرع `gh-pages` الذي يحتوي على ملفات البناء الجاهزة.

المسار الأساسي في `vite.config.ts` مضبوط على `/qasr-alsham-restaurant-website/` حتى تعمل الملفات والصور على GitHub Pages.

---

## English summary

A demo Arabic (RTL), responsive website for "Qasr Al-Sham" restaurant in Medina, Saudi Arabia, featuring a hero section, signature dishes, a filterable menu with dish details, an about section, and contact/location details with phone and WhatsApp links.

**This is a sample/demo project, not commissioned or approved by the restaurant.** The disclaimer "نموذج تجريبي غير رسمي — يحتاج إلى موافقة المطعم قبل النشر" (unofficial demo, requires the restaurant's approval before publishing) is shown on the site.

- **Live demo:** https://abdo911-m.github.io/qasr-alsham-restaurant-website/
- **Stack:** React 19, TypeScript, Vite, Tailwind CSS 4, Motion, Lucide React
- **Run locally:** `npm install --legacy-peer-deps` then `npm run dev`, and open http://localhost:3000/qasr-alsham-restaurant-website/
