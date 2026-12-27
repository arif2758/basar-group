import mongoose, { Schema, Document } from "mongoose";
import type { IProduct } from "@/types/product";

const ProductVariantAttributeSchema = new Schema(
  {
    attributeName: { type: String, required: true },
    attributeValue: { type: String, required: true },
  },
  { _id: false }
);

const ProductVariantSchema = new Schema(
  {
    variantSku: { type: String, required: true },
    variantTitle: { type: String, required: true },
    regularPrice: { type: Number, required: true, min: 0 },
    salePrice: { type: Number, min: 0 },
    stockQuantity: { type: Number, required: true, min: 0, default: 0 },
    variantImages: [{ type: String }],
    variantAttributes: [ProductVariantAttributeSchema],
  },
  { _id: true }
);

const PackOptionSchema = new Schema(
  {
    label: { type: String, required: true, trim: true },
    weightGrams: { type: Number, required: true, min: 100 },
    regularPrice: { type: Number, required: true, min: 0 },
    salePrice: { type: Number, min: 0 },
    stockQuantity: { type: Number, required: true, min: 0, default: 0 },
  },
  { _id: false }
);

const PrepOptionItemSchema = new Schema(
  {
    label: { type: String, required: true, trim: true },
    extraPrice: { type: Number, default: 0, min: 0 },
    isDefault: { type: Boolean, default: false },
  },
  { _id: false }
);

const PrepGroupSchema = new Schema(
  {
    key: { type: String, required: true, trim: true },
    label: { type: String, required: true, trim: true },
    required: { type: Boolean, default: false },
    multiSelect: { type: Boolean, default: false },
    options: { type: [PrepOptionItemSchema], default: [] },
  },
  { _id: false }
);

const FreshnessMetaSchema = new Schema(
  {
    source: { type: String, trim: true },
    packagingType: { type: String, trim: true },
    shelfLifeDays: { type: Number, min: 0 },
    netWeightNote: { type: String, trim: true },
    storageInstruction: { type: String, trim: true },
    suitableFor: { type: [String], default: [] },
    processingTimeMins: { type: Number, min: 0 },
    cookDifficulty: { type: String, enum: ["সহজ", "মাঝারি", "কঠিন"] },
    texture: { type: String, trim: true },
    fatContent: { type: String, trim: true },
    smellIntensity: { type: String, trim: true },
  },
  { _id: false }
);

const ComboItemSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    defaultQty: { type: String, required: true, trim: true },
    isOptional: { type: Boolean, default: false },
    selectedByDefault: { type: Boolean, default: true },
    extraPrice: { type: Number, default: 0, min: 0 },
  },
  { _id: false }
);

const ProductImageSchema = new Schema(
  {
    url: { type: String, required: true },
    alt: { type: String, required: true },
    order: { type: Number, required: true },
  },
  { _id: false }
);

const ProductSpecificationSchema = new Schema(
  {
    key: { type: String, required: true },
    value: { type: String, required: true },
  },
  { _id: false }
);

const ProductSchema = new Schema<IProduct & Document>(
  {
    category: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    sku: { type: String, required: true, unique: true, trim: true },
    shortDesc: { type: String, required: true, maxlength: 160 },
    description: { type: String, required: true },
    regularPrice: { type: Number, required: true, min: 0 },
    salePrice: { type: Number, min: 0 },
    costPrice: { type: Number, min: 0 },
    targetAdCost: { type: Number, min: 0 },
    stockQuantity: { type: Number, required: true, min: 0, default: 0 },
    thumbnail: { type: String, required: true },
    images: { type: [ProductImageSchema], required: true },

    status: {
      type: String,
      enum: ["published", "draft", "archived"],
      default: "draft",
    },

    // Ready-to-Cook Unified Fields
    productType: {
      type: String,
      enum: ["general", "ready_fish", "ready_veg", "combo_package"],
      default: "general",
    },
    subCategory: { type: String, trim: true },
    unitLabel: { type: String, trim: true },
    prepBadge: { type: String, trim: true },
    packOptions: { type: [PackOptionSchema], default: [] },
    prepGroups: { type: [PrepGroupSchema], default: [] },
    freshnessMeta: { type: FreshnessMetaSchema },
    comboItems: { type: [ComboItemSchema], default: [] },
    pairedSlugs: { type: [String], default: [] },

    brand: { type: Schema.Types.ObjectId, ref: "Brand" },
    variants: { type: [ProductVariantSchema], default: [] },
    supplier: { type: String, trim: true },
    weight: { type: Number, min: 0 },
    colors: { type: [String], default: [] },
    sizes: { type: [String], default: [] },
    seoTitle: { type: String },
    seoDesc: { type: String, maxlength: 160 },
    tags: [{ type: String, trim: true }],
    features: { type: [String], default: [] },
    specifications: { type: [ProductSpecificationSchema], default: [] },
    featured: { type: Boolean, default: false },
    trending: { type: Boolean, default: false },
    bestseller: { type: Boolean, default: false },
    ratings: {
      average: { type: Number, default: 0, min: 0, max: 5 },
      count: { type: Number, default: 0, min: 0 },
    },
  },
  { timestamps: true }
);

ProductSchema.index({ category: 1 });
ProductSchema.index({ brand: 1 });
ProductSchema.index({ status: 1 });
ProductSchema.index({ productType: 1, status: 1 });
ProductSchema.index({ productType: 1, subCategory: 1, status: 1 });
ProductSchema.index({ featured: 1, status: 1 });
ProductSchema.index({ trending: 1, status: 1 });
ProductSchema.index({ bestseller: 1, status: 1 });
ProductSchema.index({
  title: "text",
  description: "text",
  sku: "text",
  tags: "text",
});
ProductSchema.index({ regularPrice: 1 });
ProductSchema.index({ salePrice: 1 });
ProductSchema.index({ "ratings.average": -1 });
ProductSchema.index({ createdAt: -1 });

export const Product =
  mongoose.models.Product ||
  mongoose.model<IProduct & Document>("Product", ProductSchema);

export default Product;
