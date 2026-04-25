import { ApiResponse, EmptyResponse } from "@/types/globalTypes";
import http from "./httpServices";

/* ---------- Cart API ---------- */

export const addToCartApi = async (id: string): Promise<EmptyResponse> => {
  const res = await http.post<ApiResponse<EmptyResponse>, { id: string }>(
    "/cart/add",
    { id },
  );
  return res.data.data;
};

export const removeFromCartApi = async (id: string): Promise<EmptyResponse> => {
  const res = await http.post<ApiResponse<EmptyResponse>, { id: string }>(
    "/cart/remove",
    { id },
  );
  return res.data.data;
};

export const deleteProductFromCartApi = async (
  id: string,
): Promise<EmptyResponse> => {
  const res = await http.delete<ApiResponse<EmptyResponse>>(
    `/cart/product/${id}`,
  );
  return res.data.data;
};

export const addCouponToCartApi = async (
  code: string,
): Promise<EmptyResponse> => {
  const res = await http.post<ApiResponse<EmptyResponse>, { code: string }>(
    "/cart/coupon",
    { code },
  );
  return res.data.data;
};

export const removeCouponFromCartApi = async (): Promise<EmptyResponse> => {
  const res = await http.delete<ApiResponse<EmptyResponse>>("/cart/coupon");
  return res.data.data;
};
