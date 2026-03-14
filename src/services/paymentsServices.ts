import {
  ApiResponse,
  EmptyResponse,
  PaginatedResponse,
} from "@/types/globalTypes";
import http from "./httpServices";
import { AxiosRequestConfig } from "axios";
import { Payment } from "@/types/PaymentTypes";

/* ---------- Payment API ---------- */

export const createPaymentApi = async (): Promise<EmptyResponse> => {
  const res = await http.post<ApiResponse<EmptyResponse>, void>(
    "/payment/create",
  );
  return res.data.data;
};

export const getPaymentsApi = async (
  queries?: string,
  options?: AxiosRequestConfig,
): Promise<PaginatedResponse<Payment>> => {
  const res = await http.get<ApiResponse<PaginatedResponse<Payment>>>(
    `/admin/payment/list?${queries}`,
    options,
  );
  return res.data.data;
};

export const getPaymentApi = async (
  id: string,
  options?: AxiosRequestConfig,
): Promise<{ payment: Payment }> => {
  const res = await http.get<ApiResponse<{ payment: Payment }>>(
    `/admin/payment/${id}`,
    options,
  );
  return res.data.data;
};
