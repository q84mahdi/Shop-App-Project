import { Product } from "./productTypes";

/* ---------- Coupon ---------- */

export type CouponType = "fixedProduct" | "percent";

export interface Coupon {
  _id: string;
  code: string;
  type: CouponType;
  amount: number;
  expireDate: string;
  isActive: boolean;
  usageCount: number;
  usageLimit: number;
  productIds: Pick<Product, "_id" | "title" | "slug" | "imageLinkUrl">[];
  createdAt: string;
  updatedAt: string;
}

export interface AddCouponRequest {
  code: string;
  amount: string;
  usageLimit: string;
  type: CouponType;
  productIds: string[];
  expireDate: string;
}

export interface EditCouponRequest {
  id: string;
  data: AddCouponRequest;
}
