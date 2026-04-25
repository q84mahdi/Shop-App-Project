import { Payment } from "./PaymentTypes";
import { Product } from "./productTypes";

/* ---------- Auth ---------- */

export interface GetOtpRequest {
  phoneNumber: string;
}

export interface CheckOtpRequest {
  otp: string;
  phoneNumber: string;
}

export interface CompleteProfileRequest {
  name: string;
  email: string;
}

export interface AuthResponse {
  user: User;
  message: string;
}

export interface LogoutResponse {
  auth: boolean;
  message: string;
}

/* ---------- User Profile ---------- */

export interface User {
  _id: string;
  biography: string;
  likedProducts: string[];
  phoneNumber: string;
  isVerifiedPhoneNumber: boolean;
  isActive: boolean;
  Products: string[];
  role: "ADMIN" | "USER";
  createdAt: string;
  updatedAt: string;
  email: string;
  name: string;
  cart: {
    products: {
      quantity: number;
      productId: string;
      _id: string;
    }[];
    _id: string;
    coupon: string | null;
  };
  avatarUrl: string | null;
}

export interface Cart {
  _id: string;
  productDetail: Product[];
  coupon: {
    code: string;
    _id: string;
  } | null;
  payDetail: {
    totalOffAmount: number;
    totalPrice: number;
    totalGrossPrice: number;
    orderItems: {
      price: number;
      product: string;
    }[];
    productIds: string[];
    description: string;
  };
}
export interface UserPayment extends Omit<Payment, "user"> {
  user: string;
}

export interface UpdateProfileRequest {
  name: string;
  email: string;
  biography?: string;
  phoneNumber: string;
}

export interface getUserInfoResponse {
  user: User;
  cart: Cart;
  payments: UserPayment[];
}
