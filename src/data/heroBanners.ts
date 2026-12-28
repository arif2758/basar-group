import type { HeroSlide } from "@/components/common/HeroBannerCarousel";

/**
 * 1. MAIN HOME ("/") — 3 Slides: BASAR Group Ecosystem
 * All icon values are plain string names so data is 100% RSC-serializable.
 */
export const HOME_HERO_SLIDES: HeroSlide[] = [
  {
    id: "home-ecosystem",
    image:
      "https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
    alt: "BASAR Group - শিক্ষা, আত্মনির্ভরতা ও কমিউনিটি উন্নয়ন",
    badge: "বাছার গ্রুপ সমাজকল্যাণ",
    badgeIcon: "Sparkles",
    badgeTag: "Learn · Earn · Empower",
    titlePrefix: "সবার জন্য শিক্ষা ও সেবার",
    titleHighlight: "একটি আধুনিক ভবিষ্যৎ",
    subtitle:
      "শিক্ষা, মানবসেবা, প্রযুক্তি দক্ষতা ও নিরাপদ খাদ্যসেবার সমন্বয়ে একটি স্বনির্ভর কমিউনিটি গড়ে তোলার প্রয়াস।",
    primaryCta: {
      label: "আমাদের ডিপার্টমেন্টসমূহ",
      href: "#departments",
    },
    secondaryCta: {
      label: "ফাউন্ডেশনে যুক্ত হোন",
      href: "/foundation",
      icon: "Heart",
    },
    trustPills: [
      { icon: "GraduationCap", label: "১২৫০+ শিক্ষার্থী সহায়তা" },
      { icon: "Users", label: "৮৫+ নিয়মিত দাতা" },
      { icon: "Sparkles", label: "১৫+ কমিউনিটি প্রকল্প" },
      { icon: "ShieldCheck", label: "স্বচ্ছ ও যাচাইকৃত" },
    ],
  },
  {
    id: "home-library-foundation",
    image:
      "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
    alt: "বাছার গ্রন্থাগার ও ফাউন্ডেশন",
    badge: "জ্ঞান ও মানবিক সেবা",
    badgeIcon: "BookOpen",
    titlePrefix: "প্রতিটি বই ও সহায়তায়",
    titleHighlight: "গড়ে উঠুক উজ্জ্বল আগামী",
    subtitle:
      "বাছার গ্রন্থাগারের ৫০০+ বই এবং ফাউন্ডেশনের শিক্ষা, খাদ্য ও চিকিৎসা কর্মসূচি এখন সবার হাতের নাগালে।",
    primaryCta: {
      label: "অনলাইনে অনুদান দিন",
      href: "/foundation/donate",
      icon: "Heart",
    },
    secondaryCta: {
      label: "গ্রন্থাগার ঘুরে দেখুন",
      href: "/granthagar",
      icon: "BookOpen",
    },
    trustPills: [
      { icon: "BookOpen", label: "৫০০+ উপলব্ধ বই" },
      { icon: "Truck", label: "৩০ মিনিটে ফ্রি ডেলিভারি" },
      { icon: "Heart", label: "শিক্ষা ও খাদ্য সহায়তা" },
      { icon: "Award", label: "২০০+ সক্রিয় সদস্য" },
    ],
  },
  {
    id: "home-itpark-supershop",
    image:
      "https://res.cloudinary.com/tanjumart/image/upload/v1794798055/eco_garden_it_park_balashur_1794719680535_vzsjip.jpg",
    alt: "বাছার আইটি পার্ক ও সুপার শপ",
    badge: "আত্মনির্ভরতা ও আধুনিক সেবা",
    badgeIcon: "Laptop",
    titlePrefix: "প্রযুক্তি শিক্ষা ও",
    titleHighlight: "রেডি-টু-কুক সুপার শপ",
    subtitle:
      "একই ছাদের নিচে আন্তর্জাতিক মানের আইটি প্রশিক্ষণ এবং সেম-ডে ডেলিভারিতে ধোয়া-কাটা তাজা মাছ ও শাক-সবজি।",
    primaryCta: {
      label: "সুপার শপ দেখুন",
      href: "/super-shop",
      icon: "ShoppingBag",
    },
    secondaryCta: {
      label: "বাছার আইটি পার্ক",
      href: "/it-park",
      icon: "Laptop",
    },
    trustPills: [
      { icon: "Utensils", label: "রেডি-টু-কুক ফিশ ও সবজি" },
      { icon: "Truck", label: "সেম-ডে টাইম স্লট" },
      { icon: "GraduationCap", label: "স্কিল বুটক্যাম্প" },
      { icon: "Briefcase", label: "ফ্রিল্যান্সিং ক্যারিয়ার" },
    ],
  },
];

/**
 * 2. FOUNDATION ("/foundation") — 4 Slides
 */
export const FOUNDATION_HERO_SLIDES: HeroSlide[] = [
  {
    id: "foundation-education",
    image:
      "https://images.pexels.com/photos/8613082/pexels-photo-8613082.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
    alt: "প্রতিটি শিশুর জন্য মানসম্মত শিক্ষা নিশ্চিতকরণ",
    badge: "১২,০০০+ শিক্ষার্থী সহায়তাপ্রাপ্ত",
    badgeIcon: "Sparkles",
    badgeTag: "শিক্ষা সহায়তা",
    titlePrefix: "প্রতিটি শিশুর জন্য",
    titleHighlight: "মানসম্মত শিক্ষা নিশ্চিতকরণ",
    subtitle:
      "বই, খাতা ও শিক্ষা উপকরণ বিতরণের মাধ্যমে সুবিধাবঞ্চিত শিশুদের ভবিষ্যৎ বিনির্মাণে পাশে থাকুন।",
    primaryCta: {
      label: "শিক্ষায় অনুদান দিন",
      href: "/foundation/donate",
      icon: "Heart",
    },
    secondaryCta: {
      label: "সহায়তার আবেদন",
      href: "/foundation/request-aid",
      icon: "HelpCircle",
    },
    tertiaryCta: {
      label: "চলমান ক্যাম্পেইন",
      href: "/foundation/campaigns",
      icon: "Sparkles",
    },
  },
  {
    id: "foundation-food",
    image:
      "https://images.pexels.com/photos/6646943/pexels-photo-6646943.jpeg?auto=compress&cs=tinysrgb&w=1920",
    alt: "দরিদ্র পরিবারের মাঝে খাদ্য ও রমজান প্যাকেজ বিতরণ",
    badge: "২৫,০০০+ পরিবার উপকৃত",
    badgeIcon: "Sparkles",
    badgeTag: "খাদ্য সহায়তা",
    titlePrefix: "দরিদ্র পরিবারের মাঝে",
    titleHighlight: "খাদ্য ও রমজান প্যাকেজ",
    subtitle:
      "কোনো পরিবার যেন অনাহারে না থাকে—সেই মানবিক অঙ্গীকারে নিরবচ্ছিন্নভাবে কাজ করছে বাছার ফাউন্ডেশন।",
    primaryCta: {
      label: "খাদ্য সহায়তা দিন",
      href: "/foundation/donate",
      icon: "Heart",
    },
    secondaryCta: {
      label: "সহায়তার আবেদন",
      href: "/foundation/request-aid",
      icon: "HelpCircle",
    },
    tertiaryCta: {
      label: "চলমান ক্যাম্পেইন",
      href: "/foundation/campaigns",
      icon: "Sparkles",
    },
  },
  {
    id: "foundation-winter",
    image:
      "https://images.pexels.com/photos/6647004/pexels-photo-6647004.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
    alt: "শীতার্ত মানুষের মাঝে উষ্ণতার উপহার বিতরণ",
    badge: "৮,৫০০+ শীতার্তদের উষ্ণতা",
    badgeIcon: "Sparkles",
    badgeTag: "শীতবস্ত্র বিতরণ",
    titlePrefix: "শীতার্ত মানুষের মাঝে",
    titleHighlight: "উষ্ণতার উপহার বিতরণ",
    subtitle:
      "কঠোর শীত থেকে অসহায় শিশু ও বয়োবৃদ্ধদের সুরক্ষায় শীতবস্ত্র ও কম্বল বিতরণ কর্মসূচি।",
    primaryCta: {
      label: "শীতবস্ত্র স্পনসর করুন",
      href: "/foundation/donate",
      icon: "Heart",
    },
    secondaryCta: {
      label: "সহায়তার আবেদন",
      href: "/foundation/request-aid",
      icon: "HelpCircle",
    },
    tertiaryCta: {
      label: "চলমান ক্যাম্পেইন",
      href: "/foundation/campaigns",
      icon: "Sparkles",
    },
  },
  {
    id: "foundation-health",
    image:
      "https://images.pexels.com/photos/6646914/pexels-photo-6646914.jpeg?auto=compress&cs=tinysrgb&w=1920",
    alt: "প্রত্যন্ত অঞ্চলের জন্য বিনামূল্যে স্বাস্থ্যসেবা ও ক্যাম্প",
    badge: "১৫,০০০+ রোগীর চিকিৎসা সেবা",
    badgeIcon: "Sparkles",
    badgeTag: "স্বাস্থ্যসেবা",
    titlePrefix: "প্রত্যন্ত অঞ্চলের জন্য",
    titleHighlight: "বিনামূল্যে স্বাস্থ্যসেবা",
    subtitle:
      "সুবিধাবঞ্চিত জনপদে ফ্রি মেডিকেল ক্যাম্প ও জরুরি চিকিৎসাসেবা পৌঁছে দিতে যুক্ত হোন।",
    primaryCta: {
      label: "স্বাস্থ্যসেবায় যুক্ত হোন",
      href: "/foundation/donate",
      icon: "Heart",
    },
    secondaryCta: {
      label: "সহায়তার আবেদন",
      href: "/foundation/request-aid",
      icon: "HelpCircle",
    },
    tertiaryCta: {
      label: "চলমান ক্যাম্পেইন",
      href: "/foundation/campaigns",
      icon: "Sparkles",
    },
  },
];

/**
 * 3. GRANTHAGAR ("/granthagar") — 2 Minimal Slides
 */
export const GRANTHAGAR_HERO_SLIDES: HeroSlide[] = [
  {
    id: "granthagar-reading",
    image:
      "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
    alt: "বাছার কমিউনিটি গ্রন্থাগার",
    badge: "BASAR কমিউনিটি গ্রন্থাগার",
    badgeIcon: "BookOpen",
    titlePrefix: "প্রতিটি বইয়ের পাতায়",
    titleHighlight: "উদ্বুদ্ধ হোক আপনার চিন্তা",
    subtitle:
      "পাঠ্যবইয়ের বাইরে অনন্ত জ্ঞানের সন্ধান পেতে আমাদের কমিউনিটি গ্রন্থাগারে যুক্ত হোন—ঘরে বসেই বই নিন।",
    primaryCta: {
      label: "গ্রন্থাগারে যুক্ত হোন",
      href: "/granthagar/membership",
      icon: "Users",
    },
    secondaryCta: {
      label: "বই খুঁজুন",
      href: "/granthagar/books",
      icon: "BookOpen",
    },
    tertiaryCta: {
      label: "বই দান করুন",
      href: "/granthagar/donors",
      icon: "Gift",
    },
  },
  {
    id: "granthagar-donate",
    image:
      "https://res.cloudinary.com/tanjumart/image/upload/v1794798057/dense_mango_orchard_study_cafe_1794725099346_kriq4g.jpg",
    alt: "উন্মুক্ত পাঠচক্র, বই দান ও মাসিক কুইজ প্রতিযোগিতা",
    badge: "পাঠক ও দাতা কমিউনিটি",
    badgeIcon: "Gift",
    titlePrefix: "আপনার একটি বই",
    titleHighlight: "বদলে দিতে পারে একটি জীবন",
    subtitle:
      "পড়া শেষ হয়ে যাওয়া ভালো বইগুলো গ্রন্থাগারে দান করুন অথবা অংশ নিন আমাদের মাসিক কুইজ প্রতিযোগিতায়।",
    primaryCta: {
      label: "বই দান করুন",
      href: "/granthagar/donors",
      icon: "Gift",
    },
    secondaryCta: {
      label: "মাসিক কুইজ দেখুন",
      href: "/granthagar#monthly-quiz",
      icon: "Trophy",
    },
  },
];

/**
 * 4. IT PARK ("/it-park") — 3 Unified Campus & Career Slides
 */
export const IT_PARK_HERO_SLIDES: HeroSlide[] = [
  {
    id: "itpark-campus",
    image:
      "https://res.cloudinary.com/tanjumart/image/upload/v1794798055/eco_garden_it_park_balashur_1794719680535_vzsjip.jpg",
    alt: "বাছার ইকো আইটি পার্ক মূল ক্যাম্পাস",
    badge: "প্রস্তাবিত মূল ক্যাম্পাস · বালাসুর",
    badgeIcon: "Building2",
    titlePrefix: "আন্তর্জাতিক মানের আইটি স্কিল,",
    titleHighlight: "স্বাবলম্বী ভবিষ্যৎ",
    subtitle:
      "প্রযুক্তিগত শিক্ষায় দক্ষ হয়ে ফ্রিল্যান্সিং, রিমোট জব ও ডিজিটাল ক্যারিয়ারের পূর্ণাঙ্গ প্রস্তুতি নিন।",
    primaryCta: {
      label: "কোর্স ও বুটক্যাম্প দেখুন",
      href: "/it-park/courses",
      icon: "GraduationCap",
    },
    secondaryCta: {
      label: "চাকরির সার্কুলার",
      href: "/it-park/jobs",
      icon: "Briefcase",
    },
  },
  {
    id: "itpark-cafe",
    image:
      "https://res.cloudinary.com/tanjumart/image/upload/v1794798057/dense_mango_orchard_study_cafe_1794725099346_kriq4g.jpg",
    alt: "আমবাগান স্টাডি ক্যাফে ও কো-ওয়ার্কিং স্পেস",
    badge: "ইকো গার্ডেন ও স্টাডি ক্যাফে",
    badgeIcon: "Coffee",
    titlePrefix: "সবুজের ছায়ায় আধুনিক",
    titleHighlight: "কো‑ওয়ার্কিং ও লার্নিং স্পেস",
    subtitle:
      "নিরবচ্ছিন্ন ইন্টারনেট, বিদ্যুৎ ও শান্ত পরিবেশে ফ্রিল্যান্সার ও শিক্ষার্থীদের কাজ করার দারুণ জায়গা।",
    primaryCta: {
      label: "কো-ওয়ার্কিং স্পেস",
      href: "/it-park/coworking",
      icon: "Building2",
    },
    secondaryCta: {
      label: "সেমিনার ও হ্যাকাথন",
      href: "/it-park/events",
      icon: "Calendar",
    },
  },
  {
    id: "itpark-twilight",
    image:
      "https://res.cloudinary.com/tanjumart/image/upload/v1794799459/Twilight_Coffee_Garden_Courtyard_ekoiva.png",
    alt: "টোয়াইলাইট কফি গার্ডেন ও ডেভেলপার কমিউনিটি",
    badge: "ডেভেলপার ও উদ্যোক্তা কমিউনিটি",
    badgeIcon: "Sparkles",
    titlePrefix: "নতুন আইডিয়া ও",
    titleHighlight: "ডিজিটাল কর্মসংস্থানের কেন্দ্র",
    subtitle:
      "মেন্টরশিপ, টিম প্রজেক্ট ও লাইভ ওয়ার্কশপের মাধ্যমে বাছার আইটি পার্কের ৮টি প্রস্তাবিত ক্যাম্পাস ডিজাইন দেখুন।",
    primaryCta: {
      label: "সব ক্যাম্পাস ডিজাইন",
      href: "#campus-gallery",
      icon: "Building2",
    },
    secondaryCta: {
      label: "কোর্সসমূহ দেখুন",
      href: "/it-park/courses",
      icon: "GraduationCap",
    },
  },
];
