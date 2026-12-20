export interface MenuItem {
  id: string;
  name: string;
  category: 'grills' | 'tagines' | 'oriental' | 'appetizers' | 'desserts';
  description: string;
  portion: string;
  badge?: string;
  image: string;
  highlights: string[];
}

export const RESTAURANT_INFO = {
  name: 'قصر الشام',
  title: 'قصر الشام — مذاق يجمع العائلة',
  city: 'المدينة المنورة',
  region: 'المملكة العربية السعودية',
  address: 'ممشى الهجرة، مقابل أسواق التميمي، المدينة المنورة',
  phoneDisplay: '0539544857',
  phoneRaw: '+966539544857',
  whatsappNumber: '966539544857',
  whatsappUrl: 'https://wa.me/966539544857?text=' + encodeURIComponent('السلام عليكم، أود الاستفسار عن مطعم قصر الشام.'),
  hours: 'يومياً: من بعد صلاة الظهر حتى 1:00 صباحاً',
  ambiance: 'أجواء عائلية راقية · جلسات مريحة · مشويات فحم طازجة',
  disclaimer: 'نموذج تجريبي غير رسمي — يحتاج إلى موافقة المطعم قبل النشر',
};

import heroImg from '../assets/images/hero_qasr_alrayhan_1791979729847.jpg';
import grillsImg from '../assets/images/dish_mixed_grills_1791979731551.jpg';
import taginesImg from '../assets/images/dish_moroccan_tagine_1791979732018.jpg';
import mezzeImg from '../assets/images/dish_oriental_mezze_1791979732127.jpg';
import dessertImg from '../assets/images/dish_kunafa_dessert_1791979731769.jpg';

// Bundled high-fidelity photos for production & dev preview
export const RESTAURANT_IMAGES = {
  hero: heroImg,
  grills: grillsImg,
  tagines: taginesImg,
  mezze: mezzeImg,
  dessert: dessertImg,
};

export const MENU_CATEGORIES = [
  { id: 'all', label: 'جميع الأطباق' },
  { id: 'grills', label: 'المشويات على الفحم' },
  { id: 'tagines', label: 'الطواجن الفخارية' },
  { id: 'oriental', label: 'الأطباق الشرقية' },
  { id: 'appetizers', label: 'المقبلات والسلطات' },
  { id: 'desserts', label: 'الحلويات والمشروبات' },
] as const;

export const FEATURED_SPECIALTIES = [
  {
    id: 'spec-grills',
    title: 'المشويات على الفحم الطبيعي',
    description: 'تشكيلة مشويات مختارة من اللحوم الطازجة المتبلة بخلطة الريحان السرية والمشوية بعناية فائقة على جمر الحطب لتمنحكم نكهة تدخين متوازنة.',
    image: RESTAURANT_IMAGES.grills,
    tag: 'نكهة الفحم الأصيلة',
    dishesCount: 'أوصال، كباب، كستليتة، شيش طاووق',
  },
  {
    id: 'spec-tagines',
    title: 'طواجن فخار بطيئة الطهي',
    description: 'طواجن مغربية وشرقية في أوانٍ فخارية تقليدية تحفظ حرارة الطبق وتركيز المرق مع البرقوق واللوز والتوابل الفواحة.',
    image: RESTAURANT_IMAGES.tagines,
    tag: 'طهي بطيء ومذاق غني',
    dishesCount: 'طاجن اللحم بالبرقوق، طاجن الدجاج بالليمون',
  },
  {
    id: 'spec-mezze',
    title: 'مقبلات وسلطات شامية طازجة',
    description: 'سفرة مقبلات غنية بالحمص المخملي بزيت الزيتون البكر، ومتبل الباذنجان المدخن، والفتوش المقرمش بدبس الرمان وحبات الصنوبر.',
    image: RESTAURANT_IMAGES.mezze,
    tag: 'تُعد طازجة يومياً',
    dishesCount: 'حمص، متبل، فتوش، كبة مقلية',
  },
  {
    id: 'spec-desserts',
    title: 'حلويات شرقية ومشروبات تراثية',
    description: 'ختام يليق بضيافتكم مع كنافة ذهبية ساخنة بالجبن المنساب والفستق الحلبي، مع كؤوس الشاي بالنعناع والريحان المديني العطر.',
    image: RESTAURANT_IMAGES.dessert,
    tag: 'حلا الضيافة المدينية',
    dishesCount: 'كنافة، أم علي، شاي بالريحان',
  },
];

export const PROTOTYPE_MENU_ITEMS: MenuItem[] = [
  {
    id: 'grill-1',
    name: 'مشاوي قصر الشام المشكلة',
    category: 'grills',
    description: 'تشكيلة فاخرة تضم أسياخ كباب لحم بلدي، أوصال لحم متبلة، كستليتة غنم طرية، وشيش طاووق مع الخضار المشوية وخبز التنور الساخن وسلطة البيواز بالريحان.',
    portion: 'طبق عائلي مشبع (مناسب لـ 3-4 أشخاص)',
    badge: 'الطبق الملكي الأكثر طلباً',
    image: RESTAURANT_IMAGES.grills,
    highlights: ['لحم طازج يومياً', 'شواء على الفحم الطبيعي', 'خبز تنور طازج'],
  },
  {
    id: 'grill-2',
    name: 'كباب لحم بالريحان والصنوبر',
    category: 'grills',
    description: 'أسياخ كباب مفرومة ناعماً بتتبيلة بهارات شرقية مع أوراق الريحان العطري وحبات الصنوبر المحمصة، تُقدّم مع الأرز بالزعفران.',
    portion: 'وجبة فردية غنية (3 أسياخ)',
    badge: 'توقيع قصر الشام',
    image: RESTAURANT_IMAGES.grills,
    highlights: ['أوراق ريحان طازجة', 'صنوبر محمص', 'أرز بالزعفران'],
  },
  {
    id: 'grill-3',
    name: 'شيش طاووق مدخن بالثومية الخاصة',
    category: 'grills',
    description: 'مكعبات صدر دجاج متبلة بالزبادي والليمون والأعشاب البرية، مشوية باعتدال لتبقى طرية، مصحوبة بصلصة الثوم الكريمية والبطاطس المحمرة.',
    portion: 'وجبة مشبعة (شخص إلى شخصين)',
    image: RESTAURANT_IMAGES.grills,
    highlights: ['تتبيلة زبادي وليمون', 'صلصة ثوم منزلية', 'دجاج مبرد طازج'],
  },
  {
    id: 'grill-4',
    name: 'ريش غنم متبلة على الجمر',
    category: 'grills',
    description: 'قطع كستليتة غنم بلدي ناعمة متبلة بزيت الزيتون وإكليل الجبل والريحان، مشوية باحتراف لتظل عصارية ولذيذة.',
    portion: 'وجبة فاخرة (4 قطع ريش)',
    badge: 'مفضلة الذواقة',
    image: RESTAURANT_IMAGES.grills,
    highlights: ['لحم نعيمي بلدي', 'تتبيلة إكليل الجبل والريحان', 'شواء دقيق'],
  },
  {
    id: 'tagine-1',
    name: 'طاجن لحم الضأن بالمشمش واللوز',
    category: 'tagines',
    description: 'موزات لحم ضأن طرية تُطهى ببطء في وعاء فخاري تقليدي مع المشمش المعسل والبرقوق وحبات اللوز المقرمش ومزيج توابل رأس الحانوت.',
    portion: 'وجبة رئيسية (شخصان)',
    badge: 'طاجن تراثي أصيل',
    image: RESTAURANT_IMAGES.tagines,
    highlights: ['طهي بطيء 3 ساعات', 'مرق غني مكثف', 'فخار مغربي أصيل'],
  },
  {
    id: 'tagine-2',
    name: 'طاجن دجاج بالليمون المعصفر والزيتون',
    category: 'tagines',
    description: 'قطع دجاج متبلة بالزعفران والزنجبيل والكزبرة، مطهوة على نار هادئة مع الليمون المعصفر المخلل وزيتون الكالاماتا.',
    portion: 'وجبة متكاملة (شخصان)',
    image: RESTAURANT_IMAGES.tagines,
    highlights: ['ليمون معصفر تقليدي', 'زعفران طبيعي', 'زيتون بلدي'],
  },
  {
    id: 'tagine-3',
    name: 'طاجن كفتة داوود باشا بالفخار',
    category: 'tagines',
    description: 'كرات لحم الكفتة المتبلة مغمورة في صلصة طماطم غنية مسبوكة مع النعناع المجفف وحبات الصنوبر والأرز بالشعيرية.',
    portion: 'وجبة عائلية دافئة',
    image: RESTAURANT_IMAGES.tagines,
    highlights: ['صلصة طماطم مسبوكة', 'شعيرية وأرز محمص', 'كرات كفتة بلدي'],
  },
  {
    id: 'oriental-1',
    name: 'أرز المندي المديني باللحم',
    category: 'oriental',
    description: 'أرز بسمتي فاخر مدخن بالهيل والقرنفل والزعفران، يُقدم مع قطع لحم ضأن محمرة وذائبة، ومزيج المكسرات والزبيب وسلطة الدقوس الحارة.',
    portion: 'وجبة عائلية فاخرة',
    badge: 'نكهة حجازية أصيلة',
    image: RESTAURANT_IMAGES.hero,
    highlights: ['هيل وقرنفل مديني', 'دقوس حار بارد', 'مكسرات محمصة بالسمن'],
  },
  {
    id: 'oriental-2',
    name: 'مسقعة شرقية باللحم المفروم والجبن',
    category: 'oriental',
    description: 'طبقات من الباذنجان المشوي والبطاطس مع اللحم المفروم المتبل وصلصة البشاميل الخفيفة والجبن المحمر في الفرن.',
    portion: 'طبق رئيسي (شخص إلى شخصين)',
    image: RESTAURANT_IMAGES.tagines,
    highlights: ['باذنجان مشوي غير دهني', 'لحم مفروم بالريحان', 'جبن محمر مقرمش'],
  },
  {
    id: 'appetizer-1',
    name: 'حمص قصر الشام بالصنوبر',
    category: 'appetizers',
    description: 'حمص حب مسلوق ومطحون بقوام حريري مخملي مع الطحينة السمراء وعصير الليمون، مغطى بزيت الزيتون البكر والصنوبر المحمص.',
    portion: 'مقبلات باردة للمشاركة',
    badge: 'طازج يومياً',
    image: RESTAURANT_IMAGES.mezze,
    highlights: ['طحينة ممتازة', 'زيت زيتون بكر معصور على البارد', 'صنوبر ذهبي'],
  },
  {
    id: 'appetizer-2',
    name: 'متبل باذنجان مشوي على الحطب',
    category: 'appetizers',
    description: 'باذنجان رومي مشوي مباشرة على جمر الحطب وممزوج بالطحينة والزبادي والثوم الناعم، مزين بقطرات زيت الزيتون وحبات الرمان.',
    portion: 'مقبلات باردة للمشاركة',
    image: RESTAURANT_IMAGES.mezze,
    highlights: ['تدخين حطب طبيعي', 'حب رمان طازج', 'خالٍ من الإضافات الصناعية'],
  },
  {
    id: 'appetizer-3',
    name: 'فتوش بالخبز المحمص ودبس الرمان',
    category: 'appetizers',
    description: 'خضار موسمية طازجة تشمل الخيار والطماطم والجرجير والفجل والريحان، متبلة بالسماق البلدي ودبس الرمان وقطع الخبز المقرمشة.',
    portion: 'سلطة منعشة للمشاركة',
    image: RESTAURANT_IMAGES.mezze,
    highlights: ['دبس رمان طبيعي', 'سماق جبلي', 'خبز مقرمش بالزعتر'],
  },
  {
    id: 'appetizer-4',
    name: 'تشكيلة كبة ومقرمشات شرقية',
    category: 'appetizers',
    description: 'حبات كبة مقلية مقرمشة محشوة باللحم المفروم والصنوبر، مصحوبة بسمبوسة الجبن والأعشاب العطرية وصلصة الطحينة.',
    portion: 'صحن مقبلات ساخنة (6 قطع)',
    image: RESTAURANT_IMAGES.mezze,
    highlights: ['قرمشة ذهبية', 'حشوة لحم وصنوبر غنية', 'تُقلى عند الطلب فوراً'],
  },
  {
    id: 'dessert-1',
    name: 'كنافة نابلسية بالجبن العكاوي الفاخر',
    category: 'desserts',
    description: 'شعيرية كنافة ذهبية مقرمشة تُخبز طازجة، محشوة بجبن عكاوي مطاطي قليل الملوحة، ومسقية بالقطر المعطر بماء الورد والفستق الحلبي المجروش.',
    portion: 'حلوى ساخنة (لشخصين)',
    badge: 'تُخبز فور الطلب',
    image: RESTAURANT_IMAGES.dessert,
    highlights: ['جبن عكاوي أصلي', 'فستق حلبي درجة أولى', 'قطر خفيف بماء الورد'],
  },
  {
    id: 'dessert-2',
    name: 'أم علي الملكية بالمكسرات والقشطة البلدي',
    category: 'desserts',
    description: 'رقائق ميل فاي هشة مشبعة بالحليب المكثف الساخن والكريمة والمستكة، تعلوها طبقة غنية من الفستق والكاجو وجوز الهند المحمر.',
    portion: 'طاجن حلوى دافئ',
    image: RESTAURANT_IMAGES.dessert,
    highlights: ['قشطة طازجة', 'مكسرات فاخرة', 'تُقدّم ساخنة من الفرن'],
  },
  {
    id: 'dessert-3',
    name: 'إبريق شاي مديني بالنعناع والريحان',
    category: 'desserts',
    description: 'شاي أسود مخمر على أصوله ممزوج بأوراق النعناع الحساوي وأغصان الريحان المديني العطرية، يقدم في إبريق تركي نحاسي مع كؤوس استكانة.',
    portion: 'إبريق شاي يكفي لـ 3-4 أشخاص',
    image: RESTAURANT_IMAGES.hero,
    highlights: ['ريحان مديني أصيل', 'نعناع حساوي مغربي', 'ضيافة حجازية'],
  },
];
