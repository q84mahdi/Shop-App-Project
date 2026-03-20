import {
  ApiResponse,
  EmptyResponse,
  PaginatedResponse,
} from "@/types/globalTypes";
import http from "./httpServices";
import { AxiosRequestConfig } from "axios";
import {
  AuthResponse,
  CheckOtpRequest,
  CompleteProfileRequest,
  GetOtpRequest,
  getUserInfoResponse,
  UpdateProfileRequest,
} from "@/types/authTypes";
import { Payment } from "@/types/PaymentTypes";

/* ---------- Auth API ---------- */

export const getOtpApi = async (
  data: GetOtpRequest,
): Promise<EmptyResponse> => {
  const res = await http.post<ApiResponse<EmptyResponse>, GetOtpRequest>(
    "/user/get-otp",
    data,
  );
  return res.data.data;
};

export const checkOtpApi = async (
  data: CheckOtpRequest,
): Promise<AuthResponse> => {
  const res = await http.post<ApiResponse<AuthResponse>, CheckOtpRequest>(
    "/user/check-otp",
    data,
  );
  return res.data.data;
};

export const completeProfileApi = async (
  data: CompleteProfileRequest,
): Promise<AuthResponse> => {
  const res = await http.post<
    ApiResponse<AuthResponse>,
    CompleteProfileRequest
  >("/user/complete-profile", data);
  return res.data.data;
};

export const logoutApi = async (): Promise<EmptyResponse> => {
  const res = await http.post<ApiResponse<EmptyResponse>, void>("/user/logout");
  return res.data.data;
};

/* ---------- User Profile API ---------- */

export const updateProfileApi = async (
  data: UpdateProfileRequest,
): Promise<EmptyResponse> => {
  const res = await http.patch<
    ApiResponse<EmptyResponse>,
    UpdateProfileRequest
  >("/user/update", data);
  return res.data.data;
};

export const getUserInfoApi = async (
  options?: AxiosRequestConfig,
): Promise<getUserInfoResponse> => {
  const res = await http.get<ApiResponse<getUserInfoResponse>>(
    "/user/profile",
    options,
  );
  return res.data.data;
};

export const getUserPaymentsApi = async (
  queries?: string,
  options?: AxiosRequestConfig,
): Promise<PaginatedResponse<Payment>> => {
  const res = await http.get<ApiResponse<PaginatedResponse<Payment>>>(
    `/user/payments?${queries}`,
    options,
  );
  return res.data.data;
};
