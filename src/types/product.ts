import { ICategory } from "./category";
import type { ID, Price, StockQuantity, ProductStatus } from "./index";

export type ProductType =
  | "general"
  | "ready_fish"
  | "ready_veg"
  | "combo_package";

export interface IPackOption {
  label: string; // e.g., "৫০০ গ্রাম প্যাক", "১ কেজি প্যাক"
  weightGrams: number; // minimum 500 for ready_fish / ready_veg
  regularPrice: number;
  salePrice?: number;
  stockQuantity: number;
}

export interface IPrepOptionItem {
  label: string; // e.g., "সাধারণ পিস", "ভাজি কুচি", "চামড়া ছাড়ানো"
  extraPrice?: number;
  isDefault?: boolean;
}

export interface IPrepGroup {
  key: string; // e.g., "cuttingSize", "cleaningStyle", "headCut", "addon"
  label: string; // e.g., "কাটিং সাইজ"
  required?: boolean;
  multiSelect?: boolean;
  options: IPrepOptionItem[];
}

export interface IPrepSelection {
  groupKey: string;
  groupLabel: string;
  value: string;
  extraPrice?: number;
}

export interface IFreshnessMeta {
  source?: string; // "নদীর" | "চাষের" | "স্থানীয় খামার"
  packagingType?: string; // "Vacuum Seal" | "Airtight Box" | "Food-Grade Pouch"
  shelfLifeDays?: number;
  netWeightNote?: string;
  storageInstruction?: string;
  suitableFor?: string[];
  processingTimeMins?: number;
  cookDifficulty?: "সহজ" | "মাঝারি" | "কঠিন";
  texture?: string;
  fatContent?: string;
  smellIntensity?: string;
}

export interface IComboItem {
  name: string;
  defaultQty: string;
  isOptional?: boolean;
  selectedByDefault?: boolean;
  extraPrice?: number;
}

export interface IProductVariantAttribute {
  attributeName: string; // 'Color', 'Size', 'Storage'
  attributeValue: string; // 'Red', 'XL', '256GB'
}

export interface IProductVariant {
  variantSku: string;
  variantTitle: string; // 'Red - XL', '256GB - Silver'
  regularPrice: Price;
  salePrice?: Price;
  stockQuantity: StockQuantity;
  variantImages: string[];
  variantAttributes: IProductVariantAttribute[];
}

export interface IProductImage {
  url: string;
  alt: string;
  order: number;
}

export interface IProductSpecification {
  key: string;
  value: string;
}

export interface IProduct {
  _id: ID;
  category: ID | ICategory;
  title: string;
  slug: string;
  sku: string;
  shortDesc: string;
  description: string;
  regularPrice: Price;
  salePrice?: Price;
  costPrice?: Price;
  targetAdCost?: Price;
  stockQuantity: StockQuantity;
  thumbnail: string;
  images: IProductImage[];

  status: ProductStatus;

  // Ready-to-Cook Unified Extensions
  productType?: ProductType;
  subCategory?: string;
  unitLabel?: string; // e.g. "৫০০ গ্রাম প্যাক"
  prepBadge?: string; // short micro-badge e.g. "কাটা ও ধোয়া"
  packOptions?: IPackOption[];
  prepGroups?: IPrepGroup[];
  freshnessMeta?: IFreshnessMeta;
  comboItems?: IComboItem[];
  pairedSlugs?: string[];

  brand?: ID;
  variants: IProductVariant[];
  supplier?: string;

  weight?: number;
  colors?: string[];
  sizes?: string[];

  seoTitle?: string;
  seoDesc?: string;
  tags: string[];
  features: string[];
  specifications: IProductSpecification[];

  featured: boolean;
  trending: boolean;
  bestseller: boolean;

  ratings: {
    average: number;
    count: number;
  };

  createdAt: Date;
  updatedAt: Date;
}
