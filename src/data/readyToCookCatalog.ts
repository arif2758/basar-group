import readyFishSeed from "./readyFishSeed.json";
import readyVegSeed from "./readyVegSeed.json";
import readyCombosSeed from "./readyCombosSeed.json";

export const READY_CATEGORIES = [
  {
    name: "রেডি টু কুক ফিশ",
    slug: "ready-to-cook-fish",
    description:
      "প্রতিদিন সকালে সংগৃহীত তাজা মাছ—আঁশ ছাড়ানো, কাটা ও ধোয়া অবস্থায় সরাসরি রান্নার জন্য প্রস্তুত। ন্যূনতম ৫০০ গ্রাম প্যাক।",
    image:
      "https://res.cloudinary.com/tanjumart/image/upload/v1766904645/pangas1-1_euzpc1.webp",
    seoTitle: "রেডি টু কুক ফিশ | বাসার সুপার শপ",
    seoDesc: "তাজা কাটা ও পরিষ্কার করা মাছ অর্ডার করুন সেম-ডে ডেলিভারিতে।",
  },
  {
    name: "রেডি টু কুক শাক-সবজি",
    slug: "ready-to-cook-veg",
    description:
      "বাছাই, খোসা ছাড়ানো, ধোয়া ও পছন্দমতো কাটা তাজা শাক-সবজি। ন্যূনতম ৫০০ গ্রাম প্যাক।",
    image:
      "https://images.pexels.com/photos/1400172/pexels-photo-1400172.jpeg?auto=compress&cs=tinysrgb&w=800",
    seoTitle: "রেডি টু কুক শাক-সবজি | বাসার সুপার শপ",
    seoDesc: "কেমিক্যাল মুক্ত কাটা ও ধোয়া শাক-সবজি সেম-ডে ডেলিভারিতে।",
  },
  {
    name: "ফিশ ও ভেজি কম্বো",
    slug: "ready-to-cook-combos",
    description:
      "সাপ্তাহিক ও পরিবারের জন্য সাজানো সাশ্রয়ী রেডি-টু-কুক কম্বো প্যাক।",
    image:
      "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800",
    seoTitle: "সাপ্তাহিক ও ফ্যামিলি কম্বো প্যাক | বাসার সুপার শপ",
    seoDesc: "মাছ ও শাক-সবজির সাশ্রয়ী রেডি টু কুক কম্বো প্যাক।",
  },
] as const;

export const READY_FISH_SEED = readyFishSeed;
export const READY_VEG_SEED = readyVegSeed;
export const READY_COMBOS_SEED = readyCombosSeed;
