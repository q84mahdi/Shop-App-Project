import { AxiosRequestConfig } from "axios";
import http from "./httpServices";
import {
  ApiResponse,
  EmptyResponse,
  PaginatedResponse,
} from "@/types/globalTypes";
import {
  AddCouponRequest,
  Coupon,
  EditCouponRequest,
} from "@/types/couponTypes";

/* ---------- Coupon API ---------- */

export const getCouponsApi = async (
  queries?: string,
  options?: AxiosRequestConfig,
): Promise<PaginatedResponse<Coupon>> => {
  const res = await http.get<ApiResponse<PaginatedResponse<Coupon>>>(
    `/admin/coupon/list?${queries}`,
    options,
  );
  return res.data.data;
};

export const getCouponApi = async (
  id: string,
  options?: AxiosRequestConfig,
): Promise<{ coupon: Coupon }> => {
  const res = await http.get<ApiResponse<{ coupon: Coupon }>>(
    `/admin/coupon/${id}`,
    options,
  );
  return res.data.data;
};

export const addCouponApi = async (
  data: AddCouponRequest,
): Promise<EmptyResponse> => {
  const res = await http.post<ApiResponse<EmptyResponse>, AddCouponRequest>(
    "/admin/coupon/add",
    data,
  );
  return res.data.data;
};

export const editCouponApi = async ({
  id,
  data,
}: EditCouponRequest): Promise<EmptyResponse> => {
  const res = await http.patch<ApiResponse<EmptyResponse>, AddCouponRequest>(
    `/admin/coupon/update/${id}`,
    data,
  );
  return res.data.data;
};

export const deleteCouponApi = async (id: string): Promise<EmptyResponse> => {
  const res = await http.delete<ApiResponse<EmptyResponse>>(
    `/admin/coupon/remove/${id}`,
  );
  return res.data.data;
};
