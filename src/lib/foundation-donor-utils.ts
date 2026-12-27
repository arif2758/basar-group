export type DonorFundCategory =
  | "education"
  | "medical"
  | "winter_relief"
  | "general"
  | "food_pack"
  | "orphan_care";

export type DonorPaymentMethod = "bkash" | "nagad" | "rocket" | "bank" | "cash";

export type DonorTierKey = "platinum" | "gold" | "silver" | "supporter";

export interface DonorContribution {
  id: string;
  receiptNumber: string;
  amount: number;
  fundCategory: DonorFundCategory;
  paymentMethod: DonorPaymentMethod;
  date: string; // ISO string
  notes?: string;
}

export interface DonorProfile {
  slug: string;
  name: string;
  totalAmount: number;
  donationCount: number;
  firstDonationDate: string; // ISO string
  lastDonationDate: string; // ISO string
  latestYear: string;
  tierKey: DonorTierKey;
  isAnonymous: boolean;
  fundBreakdown: Array<{
    category: DonorFundCategory;
    label: string;
    amount: number;
    percent: number;
  }>;
  contributions: DonorContribution[];
}

export interface DonorTierGroup {
  key: DonorTierKey;
  title: string;
  minAmountLabel: string;
  color: string;
  donors: DonorProfile[];
}

export interface RecentDonationItem {
  id: string;
  donorName: string;
  donorSlug?: string;
  isAnonymous: boolean;
  amount: number;
  fundCategory: DonorFundCategory;
  dateLabel: string;
}

export const FUND_CATEGORY_LABELS: Record<DonorFundCategory, string> = {
  education: "শিক্ষা সহায়তা",
  medical: "চিকিৎসা সহায়তা",
  winter_relief: "শীতবস্ত্র বিতরণ",
  general: "সাধারণ তহবিল",
  food_pack: "খাদ্য প্যাকেজ",
  orphan_care: "এতিম সহায়তা",
};

export const PAYMENT_METHOD_LABELS: Record<DonorPaymentMethod, string> = {
  bkash: "বিকাশ",
  nagad: "নগদ",
  rocket: "রকেট",
  bank: "ব্যাংক ট্রান্সফার",
  cash: "নগদ প্রদান",
};

export const TIER_META: Record<
  DonorTierKey,
  { title: string; badgeLabel: string; minAmountLabel: string; color: string }
> = {
  platinum: {
    title: "প্লাটিনাম পৃষ্ঠপোষক",
    badgeLabel: "প্লাটিনাম",
    minAmountLabel: "৳১,০০,০০০+",
    color: "from-purple-500 to-indigo-600",
  },
  gold: {
    title: "গোল্ডেন শুভাকাঙ্ক্ষী",
    badgeLabel: "গোল্ডেন",
    minAmountLabel: "৳৫০,০০০+",
    color: "from-amber-500 to-orange-600",
  },
  silver: {
    title: "সিলভার অংশীদার",
    badgeLabel: "সিলভার",
    minAmountLabel: "৳১০,০০০+",
    color: "from-sky-500 to-blue-600",
  },
  supporter: {
    title: "সম্মানিত দাতা",
    badgeLabel: "দাতা",
    minAmountLabel: "সব অনুদান",
    color: "from-emerald-500 to-teal-600",
  },
};

export function getDonorTierKey(totalAmount: number): DonorTierKey {
  if (totalAmount >= 100000) return "platinum";
  if (totalAmount >= 50000) return "gold";
  if (totalAmount >= 10000) return "silver";
  return "supporter";
}

export function formatBDT(amount: number): string {
  return `৳${Math.round(amount).toLocaleString("bn-BD")}`;
}

export function formatBnDate(isoDate: string): string {
  try {
    const date = new Date(isoDate);
    return date.toLocaleDateString("bn-BD", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return isoDate;
  }
}

export function formatBnYear(isoDate: string): string {
  try {
    return new Date(isoDate).getFullYear().toLocaleString("bn-BD", {
      useGrouping: false,
    });
  } catch {
    return "২০২৬";
  }
}
