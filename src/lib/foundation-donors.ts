import crypto from "crypto";
import {
  FUND_CATEGORY_LABELS,
  TIER_META,
  formatBnDate,
  formatBnYear,
  getDonorTierKey,
  type DonorContribution,
  type DonorFundCategory,
  type DonorProfile,
  type DonorTierGroup,
  type DonorTierKey,
  type RecentDonationItem,
} from "@/lib/foundation-donor-utils";

export {
  FUND_CATEGORY_LABELS,
  PAYMENT_METHOD_LABELS,
  TIER_META,
  formatBDT,
  formatBnDate,
  formatBnYear,
  getDonorTierKey,
  type DonorContribution,
  type DonorProfile,
  type DonorTierGroup,
  type RecentDonationItem,
} from "@/lib/foundation-donor-utils";

function buildPublicDonorSlug(key: string): string {
  const hash = crypto
    .createHash("sha256")
    .update(`basar-donor:${key}`)
    .digest("hex")
    .slice(0, 10);
  return `donor-${hash}`;
}

function buildDonorProfile(
  slug: string,
  name: string,
  contributions: DonorContribution[],
  isAnonymous = false
): DonorProfile {
  const sorted = [...contributions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  const totalAmount = sorted.reduce((sum, c) => sum + c.amount, 0);

  const byCategory = new Map<DonorFundCategory, number>();
  for (const c of sorted) {
    byCategory.set(c.fundCategory, (byCategory.get(c.fundCategory) ?? 0) + c.amount);
  }

  const fundBreakdown = Array.from(byCategory.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([category, amount]) => ({
      category,
      label: FUND_CATEGORY_LABELS[category] ?? "সাধারণ তহবিল",
      amount,
      percent: totalAmount > 0 ? Math.round((amount / totalAmount) * 100) : 0,
    }));

  const lastDate = sorted[0]?.date ?? new Date().toISOString();
  const firstDate = sorted[sorted.length - 1]?.date ?? lastDate;

  return {
    slug,
    name,
    totalAmount,
    donationCount: sorted.length,
    firstDonationDate: firstDate,
    lastDonationDate: lastDate,
    latestYear: formatBnYear(lastDate),
    tierKey: getDonorTierKey(totalAmount),
    isAnonymous,
    fundBreakdown,
    contributions: sorted,
  };
}

function groupIntoTiers(profiles: DonorProfile[]): DonorTierGroup[] {
  const order: DonorProfile["tierKey"][] = [
    "platinum",
    "gold",
    "silver",
    "supporter",
  ];
  return order
    .map((key) => {
      const meta = TIER_META[key];
      const donors = profiles
        .filter((d) => d.tierKey === key)
        .sort((a, b) => b.totalAmount - a.totalAmount);
      return {
        key,
        title: meta.title,
        minAmountLabel: meta.minAmountLabel,
        color: meta.color,
        donors,
      };
    })
    .filter((tier) => tier.donors.length > 0);
}

// Structured pre-launch sample profiles (no private phones, emails, or real-person claims)
const SAMPLE_PROFILES: DonorProfile[] = [
  buildDonorProfile("basar-family-trust", "বাছার ফ্যামিলি ট্রাস্ট", [
    {
      id: "s1",
      receiptNumber: "BF-REC-SAMPLE-001",
      amount: 100000,
      fundCategory: "education",
      paymentMethod: "bank",
      date: "2026-11-12T10:00:00.000Z",
      notes: "বার্ষিক শিক্ষাবৃত্তি তহবিল",
    },
    {
      id: "s2",
      receiptNumber: "BF-REC-SAMPLE-002",
      amount: 80000,
      fundCategory: "medical",
      paymentMethod: "bank",
      date: "2026-07-05T10:00:00.000Z",
      notes: "চিকিৎসা ও ওষুধ সহায়তা",
    },
    {
      id: "s3",
      receiptNumber: "BF-REC-SAMPLE-003",
      amount: 70000,
      fundCategory: "food_pack",
      paymentMethod: "bank",
      date: "2026-03-18T10:00:00.000Z",
      notes: "খাদ্য প্যাকেজ কর্মসূচি",
    },
  ]),
  buildDonorProfile("shafiqul-islam-fund", "আলহাজ্ব শফিকুল ইসলাম মেমোরিয়াল ফান্ড", [
    {
      id: "s4",
      receiptNumber: "BF-REC-SAMPLE-004",
      amount: 100000,
      fundCategory: "orphan_care",
      paymentMethod: "bank",
      date: "2026-09-20T10:00:00.000Z",
      notes: "এতিম শিশুদের সহায়তা",
    },
    {
      id: "s5",
      receiptNumber: "BF-REC-SAMPLE-005",
      amount: 50000,
      fundCategory: "winter_relief",
      paymentMethod: "bkash",
      date: "2026-01-14T10:00:00.000Z",
      notes: "শীতবস্ত্র বিতরণ",
    },
  ]),
  buildDonorProfile("anonymous-patron", "বেনামী সমাজসেবী", [
    {
      id: "s6",
      receiptNumber: "BF-REC-SAMPLE-006",
      amount: 120000,
      fundCategory: "general",
      paymentMethod: "bank",
      date: "2026-10-08T10:00:00.000Z",
    },
  ], true),
  buildDonorProfile("rafiqul-ahsan-family", "মো. রফিকুল আহসান ও পরিবার (প্রবাসী)", [
    {
      id: "s7",
      receiptNumber: "BF-REC-SAMPLE-007",
      amount: 50000,
      fundCategory: "education",
      paymentMethod: "bank",
      date: "2026-10-25T10:00:00.000Z",
      notes: "শিক্ষা উপকরণ সহায়তা",
    },
    {
      id: "s8",
      receiptNumber: "BF-REC-SAMPLE-008",
      amount: 30000,
      fundCategory: "food_pack",
      paymentMethod: "bkash",
      date: "2026-04-02T10:00:00.000Z",
    },
  ]),
  buildDonorProfile("meghna-trading", "মেঘনা ট্রেডিং কর্পোরেশন", [
    {
      id: "s9",
      receiptNumber: "BF-REC-SAMPLE-009",
      amount: 75000,
      fundCategory: "general",
      paymentMethod: "bank",
      date: "2026-08-19T10:00:00.000Z",
    },
  ]),
  buildDonorProfile("mahmudur-fahmida", "ডা. মাহমুদুর রহমান ও ডা. ফাহমিদা", [
    {
      id: "s10",
      receiptNumber: "BF-REC-SAMPLE-010",
      amount: 40000,
      fundCategory: "medical",
      paymentMethod: "nagad",
      date: "2026-09-12T10:00:00.000Z",
    },
    {
      id: "s11",
      receiptNumber: "BF-REC-SAMPLE-011",
      amount: 20000,
      fundCategory: "medical",
      paymentMethod: "bkash",
      date: "2026-05-03T10:00:00.000Z",
    },
  ]),
  buildDonorProfile("united-friends-forum", "ইউনাইটেড ফ্রেন্ডস ফোরাম", [
    {
      id: "s12",
      receiptNumber: "BF-REC-SAMPLE-012",
      amount: 25000,
      fundCategory: "food_pack",
      paymentMethod: "bkash",
      date: "2026-11-01T10:00:00.000Z",
    },
    {
      id: "s13",
      receiptNumber: "BF-REC-SAMPLE-013",
      amount: 25000,
      fundCategory: "winter_relief",
      paymentMethod: "nagad",
      date: "2026-01-22T10:00:00.000Z",
    },
  ]),
  buildDonorProfile("mustafizur-rahman", "ইঞ্জি. মোস্তাফিজুর রহমান", [
    {
      id: "s14",
      receiptNumber: "BF-REC-SAMPLE-014",
      amount: 15000,
      fundCategory: "education",
      paymentMethod: "bkash",
      date: "2026-10-14T10:00:00.000Z",
    },
    {
      id: "s15",
      receiptNumber: "BF-REC-SAMPLE-015",
      amount: 15000,
      fundCategory: "general",
      paymentMethod: "bkash",
      date: "2026-06-09T10:00:00.000Z",
    },
  ]),
  buildDonorProfile("uttor-balashur-expath", "উত্তর বালাশুর প্রবাসী কল্যাণ পরিষদ", [
    {
      id: "s16",
      receiptNumber: "BF-REC-SAMPLE-016",
      amount: 25000,
      fundCategory: "food_pack",
      paymentMethod: "bank",
      date: "2026-09-04T10:00:00.000Z",
    },
  ]),
  buildDonorProfile("kazi-tanvir-ahmed", "কাজী তানভীর আহমেদ", [
    {
      id: "s17",
      receiptNumber: "BF-REC-SAMPLE-017",
      amount: 12000,
      fundCategory: "medical",
      paymentMethod: "nagad",
      date: "2026-08-11T10:00:00.000Z",
    },
    {
      id: "s18",
      receiptNumber: "BF-REC-SAMPLE-018",
      amount: 8000,
      fundCategory: "education",
      paymentMethod: "bkash",
      date: "2026-03-27T10:00:00.000Z",
    },
  ]),
  buildDonorProfile("sunshine-youth-club", "সানশাইন যুব সংঘ", [
    {
      id: "s19",
      receiptNumber: "BF-REC-SAMPLE-019",
      amount: 15000,
      fundCategory: "winter_relief",
      paymentMethod: "cash",
      date: "2026-02-02T10:00:00.000Z",
    },
  ]),
];

const CORPORATE_PARTNERS = [
  { name: "BASAR Super Shop", role: "খাদ্য প্যাকেজ ও লজিস্টিক পার্টনার" },
  { name: "BASAR IT Park", role: "ডিজিটাল ও আইটি প্রশিক্ষণ পার্টনার" },
  { name: "বাছার গ্রন্থাগার", role: "শিক্ষা ও পাঠাগার উন্নয়ন পার্টনার" },
  {
    name: "শ্রীনগর স্থানীয় স্বাস্থ্যসেবা পার্টনার",
    role: "বিনামূল্যে স্বাস্থ্যসেবা ও ক্যাম্প পার্টনার",
  },
];

function buildSampleRecentDonations(): RecentDonationItem[] {
  return SAMPLE_PROFILES.flatMap((profile) =>
    profile.contributions.map((c) => ({
      id: c.id,
      donorName: profile.isAnonymous ? "বেনামী শুভাকাঙ্ক্ষী" : profile.name,
      donorSlug: profile.isAnonymous ? undefined : profile.slug,
      isAnonymous: profile.isAnonymous,
      amount: c.amount,
      fundCategory: c.fundCategory,
      dateLabel: formatBnDate(c.date),
      _ts: new Date(c.date).getTime(),
    }))
  )
    .sort((a, b) => b._ts - a._ts)
    .slice(0, 5)
    .map(({ _ts, ...item }) => item);
}

async function fetchLiveVerifiedProfiles(): Promise<{
  profiles: DonorProfile[];
  recentDonors: RecentDonationItem[];
} | null> {
  try {
    const [{ dbConnect }, { FoundationDonation }] = await Promise.all([
      import("@/lib/db"),
      import("@/models/FoundationDonation"),
    ]);

    await dbConnect();
    const docs = await FoundationDonation.find({ status: "verified" })
      .sort({ createdAt: -1 })
      .limit(500)
      .lean();

    if (!docs || docs.length === 0) {
      return null;
    }

    const grouped = new Map<
      string,
      { name: string; isAnonymous: boolean; items: DonorContribution[] }
    >();

    for (const doc of docs) {
      const isAnonymous = Boolean(doc.isAnonymous);
      const rawKey = isAnonymous
        ? `anon-${String(doc._id)}`
        : (doc.donorPhone || doc.donorName).replace(/\D/g, "") ||
          doc.donorName.trim().toLowerCase();
      const slug = buildPublicDonorSlug(rawKey);
      const displayName = isAnonymous ? "বেনামী শুভাকাঙ্ক্ষী" : doc.donorName;

      if (!grouped.has(slug)) {
        grouped.set(slug, { name: displayName, isAnonymous, items: [] });
      }
      grouped.get(slug)!.items.push({
        id: String(doc._id),
        receiptNumber: doc.receiptNumber,
        amount: doc.amount,
        fundCategory: doc.fundCategory,
        paymentMethod: doc.paymentMethod,
        date: new Date(doc.createdAt).toISOString(),
        notes: doc.notes,
      });
    }

    const profiles = Array.from(grouped.entries()).map(([slug, entry]) =>
      buildDonorProfile(slug, entry.name, entry.items, entry.isAnonymous)
    );

    const recentDonors: RecentDonationItem[] = docs.slice(0, 5).map((doc) => {
      const isAnonymous = Boolean(doc.isAnonymous);
      const rawKey = isAnonymous
        ? `anon-${String(doc._id)}`
        : (doc.donorPhone || doc.donorName).replace(/\D/g, "") ||
          doc.donorName.trim().toLowerCase();
      return {
        id: String(doc._id),
        donorName: isAnonymous ? "বেনামী শুভাকাঙ্ক্ষী" : doc.donorName,
        donorSlug: isAnonymous ? undefined : buildPublicDonorSlug(rawKey),
        isAnonymous,
        amount: doc.amount,
        fundCategory: doc.fundCategory,
        dateLabel: formatBnDate(new Date(doc.createdAt).toISOString()),
      };
    });

    return { profiles, recentDonors };
  } catch (error) {
    console.error("Failed to fetch live foundation donations:", error);
    return null;
  }
}

export async function getPublicDonorWallData(): Promise<{
  tiers: DonorTierGroup[];
  recentDonors: RecentDonationItem[];
  corporatePartners: Array<{ name: string; role: string }>;
  isSampleData: boolean;
}> {
  const live = await fetchLiveVerifiedProfiles();
  if (live && live.profiles.length > 0) {
    return {
      tiers: groupIntoTiers(live.profiles),
      recentDonors: live.recentDonors,
      corporatePartners: CORPORATE_PARTNERS,
      isSampleData: false,
    };
  }

  return {
    tiers: groupIntoTiers(SAMPLE_PROFILES),
    recentDonors: buildSampleRecentDonations(),
    corporatePartners: CORPORATE_PARTNERS,
    isSampleData: true,
  };
}

export async function getPublicDonorBySlug(slug: string): Promise<{
  donor: DonorProfile;
  isSampleData: boolean;
} | null> {
  const live = await fetchLiveVerifiedProfiles();
  if (live && live.profiles.length > 0) {
    const found = live.profiles.find((p) => p.slug === slug && !p.isAnonymous);
    return found ? { donor: found, isSampleData: false } : null;
  }

  const found = SAMPLE_PROFILES.find((p) => p.slug === slug && !p.isAnonymous);
  return found ? { donor: found, isSampleData: true } : null;
}
