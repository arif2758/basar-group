import mongoose, { Schema, Model } from "mongoose";
import type { IOrder } from "@/types/order";

const PrepSelectionSchema = new Schema(
  {
    groupKey: { type: String, required: true, trim: true },
    groupLabel: { type: String, required: true, trim: true },
    value: { type: String, required: true, trim: true },
    extraPrice: { type: Number, default: 0, min: 0 },
  },
  { _id: false }
);

const OrderItemSchema = new Schema(
  {
    product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    variant: { type: Schema.Types.ObjectId },
    color: { type: String, trim: true },
    size: { type: String, trim: true },
    packLabel: { type: String, trim: true },
    packWeightGrams: { type: Number, min: 0 },
    prepSelections: { type: [PrepSelectionSchema], default: [] },
    productTitle: { type: String, required: true },
    productSlug: { type: String, required: true },
    productImage: { type: String, required: true },
    unitPrice: { type: Number, required: true, min: 0 },
    itemQuantity: { type: Number, required: true, min: 1 },
    productSku: { type: String, required: true },
  },
  { _id: true }
);

const DeliverySlotSchema = new Schema(
  {
    date: { type: String, required: true, trim: true },
    slotId: {
      type: String,
      enum: ["morning", "afternoon", "evening"],
      required: true,
    },
    label: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const OrderShippingSchema = new Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    addressLine1: { type: String, required: true },
    addressLine2: { type: String },
    city: { type: String },
    district: { type: String },
    postalCode: { type: String },
    deliveryZone: { type: String },
    deliveryArea: { type: String },
  },
  { _id: false }
);

const OrderSchema = new Schema<IOrder>(
  {
    orderNumber: { type: String, required: true, unique: true },
    brandCode: { type: String, default: "BG" }, // Basar Group / Super Shop
    channelSource: { type: String, default: "web" },
    user: { type: Schema.Types.ObjectId, ref: "User" },
    customerPhone: { type: String, required: true, trim: true },
    items: { type: [OrderItemSchema], required: true },
    shipping: { type: OrderShippingSchema, required: true },
    isPerishableOrder: { type: Boolean, default: false },
    deliverySlot: { type: DeliverySlotSchema },
    subtotal: { type: Number, required: true, min: 0 },
    shippingCost: { type: Number, required: true, min: 0, default: 0 },
    totalWeightGrams: { type: Number, default: 500 },
    discount: { type: Number, required: true, min: 0, default: 0 },
    vipPrivilege: { type: Number, min: 0, default: 0 },
    advancePaid: { type: Number, min: 0, default: 0 },
    purchaseCost: { type: Number, min: 0, default: 0 },
    courierCodFee: { type: Number, min: 0, default: 0 },
    total: { type: Number, required: true, min: 0 },
    paymentMethod: {
      type: String,
      enum: ["cod", "mobile", "manual"],
      required: true,
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending",
    },
    transactionId: { type: String, trim: true },
    senderNumber: { type: String, trim: true },
    paymentProvider: {
      type: String,
      enum: ["bkash", "nagad", "rocket"],
      trim: true,
    },
    orderStatus: {
      type: String,
      enum: [
        "pending",
        "confirmed",
        "processing",
        "shipped",
        "delivered",
        "cancelled",
        "returned",
        "in_return",
      ],
      default: "pending",
    },
    paidAt: { type: Date },
    shippedAt: { type: Date },
    deliveredAt: { type: Date },
    cancelledAt: { type: Date },
    customerNotes: { type: String },
    adminNotes: { type: String },
    couponCode: { type: String, trim: true },
    courierProvider: {
      type: String,
      enum: ["offline", "pathao", "steadfast", "paperfly", "redx"],
      default: "offline",
    },
    courierConsignmentId: { type: String, trim: true },
    courierStoreId: { type: String, trim: true },
    courierTrackingId: { type: String, trim: true },
    courierStatus: { type: String, trim: true },
    courierReason: { type: String, trim: true },
    courierRiderName: { type: String, trim: true },
    courierRiderPhone: { type: String, trim: true },
    courierLastLogDesc: { type: String, trim: true },
    courierLastUpdated: { type: Date },
    courierAttemptCount: { type: Number, default: 0 },
    followUps: [
      {
        outcome: { type: String, required: true },
        note: { type: String, trim: true },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

OrderSchema.index({ user: 1 });
OrderSchema.index({ orderStatus: 1 });
OrderSchema.index({ courierProvider: 1 });
OrderSchema.index({ paymentStatus: 1 });
OrderSchema.index({ createdAt: -1 });
OrderSchema.index({ customerPhone: 1 });
OrderSchema.index({ "shipping.phone": 1 });

export const Order: Model<IOrder> =
  mongoose.models.Order || mongoose.model<IOrder>("Order", OrderSchema);

export default Order;
