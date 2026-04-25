import {
  ApiResponse,
  EmptyResponse,
  PaginatedResponse,
} from "@/types/globalTypes";
import http from "./httpServices";
import { AxiosRequestConfig } from "axios";
import {
  AddCategoryRequest,
  Category,
  EditCategoryRequest,
} from "@/types/categoryTypes";

/* ---------- Category API ---------- */

export const getCategoriesApi = async (
  queries?: string,
  options?: AxiosRequestConfig,
): Promise<PaginatedResponse<Category>> => {
  const res = await http.get<ApiResponse<PaginatedResponse<Category>>>(
    `/category/list?${queries}`,
    options,
  );
  return res.data.data;
};

export const getCategoryApi = async (
  id: string,
  options?: AxiosRequestConfig,
): Promise<{ category: Category }> => {
  const res = await http.get<ApiResponse<{ category: Category }>>(
    `/category/${id}`,
    options,
  );
  return res.data.data;
};

export const addCategoryApi = async (
  data: AddCategoryRequest,
): Promise<EmptyResponse> => {
  const res = await http.post<ApiResponse<EmptyResponse>, AddCategoryRequest>(
    "/admin/category/add",
    data,
  );
  return res.data.data;
};

export const editCategoryApi = async ({
  id,
  data,
}: EditCategoryRequest): Promise<EmptyResponse> => {
  const res = await http.patch<ApiResponse<EmptyResponse>, AddCategoryRequest>(
    `/admin/category/update/${id}`,
    data,
  );
  return res.data.data;
};

export const deleteCategoryApi = async (id: string): Promise<EmptyResponse> => {
  const res = await http.delete<ApiResponse<EmptyResponse>>(
    `/admin/category/remove/${id}`,
  );
  return res.data.data;
};
