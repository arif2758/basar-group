import mongoose, { Schema, Document } from "mongoose";
import type { ICart } from "@/types/cart";

const PrepSelectionSchema = new Schema(
  {
    groupKey: { type: String, required: true, trim: true },
    groupLabel: { type: String, required: true, trim: true },
    value: { type: String, required: true, trim: true },
    extraPrice: { type: Number, default: 0, min: 0 },
  },
  { _id: false }
);

const CartItemSchema = new Schema(
  {
    product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    variant: { type: Schema.Types.ObjectId },
    color: { type: String, trim: true },
    size: { type: String, trim: true },
    optionHash: { type: String, trim: true },
    packLabel: { type: String, trim: true },
    packWeightGrams: { type: Number, min: 0 },
    prepSelections: { type: [PrepSelectionSchema], default: [] },
    itemQuantity: { type: Number, required: true, min: 1 },
    addedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const CartSchema = new Schema<ICart & Document>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User" },
    sessionId: { type: String }, // For guest users
    items: { type: [CartItemSchema], default: [] },
  },
  { timestamps: true }
);

CartSchema.index({ user: 1 });
CartSchema.index({ sessionId: 1 });
// Auto-delete Guest Cart after 30 days
CartSchema.index({ updatedAt: 1 }, { expireAfterSeconds: 2592000 });

export const Cart =
  mongoose.models.Cart || mongoose.model<ICart & Document>("Cart", CartSchema);

export default Cart;
