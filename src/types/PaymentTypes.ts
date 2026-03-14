import { Cart } from "./authTypes";

/* ---------- Payment ---------- */

export interface Payment {
  _id: string;
  invoiceNumber: string;
  paymentMethod: string;
  amount: number;
  description: string;
  status: string;
  isPaid: boolean;
  authority: string;
  user: string;
  paymentDate: string;
  cart: Cart;
  createdAt: string;
  updatedAt: string;
}
