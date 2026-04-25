import { AxiosRequestConfig } from "axios";
import http from "./httpServices";
import { ApiResponse, PaginatedResponse } from "@/types/globalTypes";
import { User } from "@/types/authTypes";

/* ---------- User API ---------- */

export const getUsersApi = async (
  queries?: string,
  options?: AxiosRequestConfig,
): Promise<PaginatedResponse<Omit<User, "cart">>> => {
  const res = await http.get<
    ApiResponse<PaginatedResponse<Omit<User, "cart">>>
  >(`/admin/user/list?${queries}`, options);
  return res.data.data;
};

export const getUserApi = async (
  id: string,
  options?: AxiosRequestConfig,
): Promise<{ user: Omit<User, "cart"> }> => {
  const res = await http.get<ApiResponse<{ user: Omit<User, "cart"> }>>(
    `/admin/user/profile/${id}`,
    options,
  );
  return res.data.data;
};
