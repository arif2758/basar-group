import type { ID, ItemQuantity } from "./index";
import type { IPackOption, IPrepSelection, ProductType } from "./product";

export interface ICartItem {
  product: ID;
  variant?: ID;
  color?: string;
  size?: string;
  optionHash?: string;
  packLabel?: string;
  packWeightGrams?: number;
  prepSelections?: IPrepSelection[];
  itemQuantity: ItemQuantity;
  addedAt: Date;
}

export interface IPopulatedCartItem extends Omit<ICartItem, "product"> {
  product: {
    _id: string;
    title: string;
    slug: string;
    thumbnail: string;
    regularPrice: number;
    salePrice?: number;
    stockQuantity: number;
    status: string;
    weight?: number;
    productType?: ProductType;
    unitLabel?: string;
    prepBadge?: string;
    packOptions?: IPackOption[];
    category?: {
      slug: string;
    };
  };
  unitPrice?: number;
  weightGrams?: number;
  subtotal: number;
}

export interface ICart {
  user?: ID;
  sessionId?: string;
  items: ICartItem[];
  createdAt: Date;
  updatedAt: Date;
}
