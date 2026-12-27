import type { Document, Types } from "mongoose";
import type {
  Price,
  ItemQuantity,
  PaymentMethod,
  PaymentStatus,
  OrderStatus,
  ID,
} from "./index";
import type { IPrepSelection } from "./product";

export type DeliveryZone = "inside_dhaka" | "outside_dhaka" | "sub_dhaka" | string;

export type DeliverySlotId = "morning" | "afternoon" | "evening";

export interface IDeliverySlot {
  date: string; // YYYY-MM-DD
  slotId: DeliverySlotId;
  label: string; // e.g., "সকাল (৮:০০ – ১২:০০)"
}

export interface IOrderItem {
  product: ID;
  variant?: ID;
  color?: string;
  size?: string;
  packLabel?: string;
  packWeightGrams?: number;
  prepSelections?: IPrepSelection[];
  productTitle: string;
  productSlug: string;
  productImage: string;
  unitPrice: Price;
  itemQuantity: ItemQuantity;
  productSku: string;
}

export interface IOrderShipping {
  name: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city?: string;
  district?: string;
  postalCode?: string;
  deliveryZone?: string;
  deliveryArea?: DeliveryZone;
}

export type ChannelSource =
  | "web"
  | "facebook_page"
  | "facebook_marketplace"
  | "instagram"
  | "whatsapp"
  | "threads"
  | "google"
  | "offline"
  | "quora";

export const CHANNEL_PREFIXES: Record<ChannelSource, string> = {
  web: "WEB",
  facebook_page: "FBP",
  facebook_marketplace: "FBM",
  instagram: "IG",
  whatsapp: "WA",
  threads: "TH",
  google: "GOOG",
  offline: "OFF",
  quora: "QR",
};

export const CHANNEL_LABELS: Record<ChannelSource, string> = {
  web: "Website",
  facebook_page: "Facebook Page",
  facebook_marketplace: "FB Marketplace",
  instagram: "Instagram",
  whatsapp: "WhatsApp",
  threads: "Threads",
  google: "Google",
  offline: "Off Line",
  quora: "Quora",
};

export type FollowUpOutcome =
  | "phone_off"
  | "no_answer"
  | "will_receive"
  | "rescheduled"
  | "refused"
  | "contacted"
  | "other";

export type CourierProviderName =
  | "offline"
  | "pathao"
  | "steadfast"
  | "paperfly"
  | "redx";

export interface IFollowUpEntry {
  _id?: string;
  outcome: FollowUpOutcome;
  note?: string;
  createdAt: Date | string;
}

export interface IOrderBase {
  orderNumber: string;
  brandCode?: string;
  channelSource?: ChannelSource;
  user?: ID;
  customerPhone: string;
  items: IOrderItem[];
  shipping: IOrderShipping;
  isPerishableOrder?: boolean;
  deliverySlot?: IDeliverySlot;
  subtotal: Price;
  shippingCost: Price;
  totalWeightGrams?: number;
  discount: Price;
  vipPrivilege?: Price;
  advancePaid?: Price;
  purchaseCost?: Price;
  courierCodFee?: Price;
  total: Price;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  transactionId?: string;
  senderNumber?: string;
  paymentProvider?: "bkash" | "nagad" | "rocket";
  orderStatus: OrderStatus;
  paidAt?: Date;
  shippedAt?: Date;
  deliveredAt?: Date;
  cancelledAt?: Date;
  customerNotes?: string;
  adminNotes?: string;
  couponCode?: string;
  courierProvider?: CourierProviderName;
  courierConsignmentId?: string;
  courierStoreId?: string;
  courierTrackingId?: string;
  courierStatus?: string;
  courierReason?: string;
  courierRiderName?: string;
  courierRiderPhone?: string;
  courierLastLogDesc?: string;
  courierLastUpdated?: Date | string;
  courierAttemptCount?: number;
  followUps?: IFollowUpEntry[];
}

export interface IOrder extends IOrderBase, Document {
  _id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export interface IOrderSerializable extends IOrderBase {
  _id: string;
  createdAt: string;
  updatedAt: string;
}
