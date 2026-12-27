import type {
  IPackOption,
  IPrepGroup,
  IPrepSelection,
  IProduct,
  ProductType,
} from "@/types/product";
import type { DeliverySlotId } from "@/types/order";

export const FREE_DELIVERY_THRESHOLD = 1000;
export const MIN_READY_PACK_GRAMS = 500;

export const DELIVERY_TIME_SLOTS: Array<{
  id: DeliverySlotId;
  label: string;
  shortLabel: string;
  endHour: number; // local hour (24h) after which same-day slot closes (1h cutoff buffer built in)
  subtext: string;
}> = [
  {
    id: "morning",
    label: "সকাল (৮:০০ – ১২:০০)",
    shortLabel: "সকাল ৮–১২",
    endHour: 10,
    subtext: "তাজা সকালের কাটিং",
  },
  {
    id: "afternoon",
    label: "দুপুর (১২:০০ – ৫:০০)",
    shortLabel: "দুপুর ১২–৫",
    endHour: 15,
    subtext: "দুপুর ও বিকেলের রান্না",
  },
  {
    id: "evening",
    label: "সন্ধ্যা (৫:০০ – ৯:০০)",
    shortLabel: "সন্ধ্যা ৫–৯",
    endHour: 19,
    subtext: "রাতের ডিনারের জন্য",
  },
];

export function isPerishableType(productType?: ProductType): boolean {
  return (
    productType === "ready_fish" ||
    productType === "ready_veg" ||
    productType === "combo_package"
  );
}

export function getDeliveryDateOptions(now: Date = new Date()): Array<{
  date: string;
  label: string;
  subLabel: string;
  isToday: boolean;
}> {
  const formatter = new Intl.DateTimeFormat("bn-BD", {
    day: "numeric",
    month: "short",
  });

  const makeIsoDate = (d: Date) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const today = new Date(now);
  const tomorrow = new Date(now);
  tomorrow.setDate(today.getDate() + 1);
  const dayAfter = new Date(now);
  dayAfter.setDate(today.getDate() + 2);

  const hasTodaySlotOpen = now.getHours() < 19;

  const list = [
    ...(hasTodaySlotOpen
      ? [
          {
            date: makeIsoDate(today),
            label: "আজই",
            subLabel: formatter.format(today),
            isToday: true,
          },
        ]
      : []),
    {
      date: makeIsoDate(tomorrow),
      label: "আগামীকাল",
      subLabel: formatter.format(tomorrow),
      isToday: false,
    },
    {
      date: makeIsoDate(dayAfter),
      label: "পরশু",
      subLabel: formatter.format(dayAfter),
      isToday: false,
    },
  ];

  return list;
}

export function isSlotAvailableForDate(
  slotId: DeliverySlotId,
  dateStr: string,
  now: Date = new Date()
): boolean {
  const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(now.getDate()).padStart(2, "0")}`;

  if (dateStr !== todayIso) return true;
  const slot = DELIVERY_TIME_SLOTS.find((s) => s.id === slotId);
  if (!slot) return false;
  return now.getHours() < slot.endHour;
}

export function getDefaultPackOption(
  product: Pick<
    IProduct,
    "packOptions" | "regularPrice" | "salePrice" | "stockQuantity" | "weight" | "unitLabel"
  >
): IPackOption | null {
  if (!product.packOptions || product.packOptions.length === 0) return null;
  const inStock = product.packOptions.find((p) => p.stockQuantity > 0);
  return inStock || product.packOptions[0];
}

export function getDefaultPrepSelections(
  prepGroups?: IPrepGroup[]
): IPrepSelection[] {
  if (!prepGroups || prepGroups.length === 0) return [];
  const defaults: IPrepSelection[] = [];

  for (const group of prepGroups) {
    if (!group.options || group.options.length === 0) continue;
    const defaultOpt =
      group.options.find((o) => o.isDefault) ||
      (group.required ? group.options[0] : undefined);
    if (defaultOpt) {
      defaults.push({
        groupKey: group.key,
        groupLabel: group.label,
        value: defaultOpt.label,
        extraPrice: defaultOpt.extraPrice || 0,
      });
    }
  }
  return defaults;
}

export function buildOptionHash(params: {
  color?: string;
  size?: string;
  packLabel?: string;
  prepSelections?: IPrepSelection[];
}): string {
  const prepKey = (params.prepSelections || [])
    .slice()
    .sort((a, b) =>
      `${a.groupKey}:${a.value}`.localeCompare(`${b.groupKey}:${b.value}`)
    )
    .map((p) => `${p.groupKey}=${p.value}`)
    .join("|");

  return [
    params.color ? `c:${params.color}` : "",
    params.size ? `s:${params.size}` : "",
    params.packLabel ? `p:${params.packLabel}` : "",
    prepKey ? `r:${prepKey}` : "",
  ]
    .filter(Boolean)
    .join("::");
}

export function resolveItemPricing(
  product: Pick<
    IProduct,
    | "regularPrice"
    | "salePrice"
    | "stockQuantity"
    | "weight"
    | "packOptions"
    | "prepGroups"
  >,
  packLabel?: string,
  prepSelections?: IPrepSelection[]
): {
  pack?: IPackOption;
  regularPrice: number;
  salePrice?: number;
  baseUnitPrice: number;
  extraPrice: number;
  unitPrice: number;
  weightGrams: number;
  stockQuantity: number;
  validatedPrepSelections: IPrepSelection[];
} {
  const pack =
    product.packOptions && product.packOptions.length > 0
      ? product.packOptions.find((p) => p.label === packLabel) ||
        product.packOptions[0]
      : undefined;

  const regularPrice = pack ? pack.regularPrice : product.regularPrice;
  const salePrice = pack ? pack.salePrice : product.salePrice;
  const baseUnitPrice =
    salePrice && salePrice > 0 && salePrice < regularPrice
      ? salePrice
      : regularPrice;
  const weightGrams = pack ? pack.weightGrams : product.weight || 500;
  const stockQuantity = pack ? pack.stockQuantity : product.stockQuantity;

  // Validate prep selections against authoritative product prepGroups (prevent client price spoofing)
  const validatedPrepSelections: IPrepSelection[] = [];
  if (prepSelections && prepSelections.length > 0 && product.prepGroups) {
    for (const sel of prepSelections) {
      const group = product.prepGroups.find((g) => g.key === sel.groupKey);
      if (!group) continue;
      const opt = group.options.find((o) => o.label === sel.value);
      if (!opt) continue;
      validatedPrepSelections.push({
        groupKey: group.key,
        groupLabel: group.label,
        value: opt.label,
        extraPrice: opt.extraPrice || 0,
      });
    }
  }

  const extraPrice = validatedPrepSelections.reduce(
    (sum, s) => sum + (s.extraPrice || 0),
    0
  );

  return {
    pack,
    regularPrice,
    salePrice,
    baseUnitPrice,
    extraPrice,
    unitPrice: Math.round(baseUnitPrice + extraPrice),
    weightGrams,
    stockQuantity,
    validatedPrepSelections,
  };
}
