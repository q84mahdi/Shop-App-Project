import { AxiosRequestConfig } from "axios";
import http from "./httpServices";
import {
  ApiResponse,
  EmptyResponse,
  PaginatedResponse,
} from "@/types/globalTypes";
import { EditProductRequest, Product } from "@/types/productTypes";

/* ---------- Product API ---------- */

export const getProductsApi = async (
  queries?: string,
  options?: AxiosRequestConfig,
): Promise<PaginatedResponse<Product>> => {
  const res = await http.get<ApiResponse<PaginatedResponse<Product>>>(
    `/product/list?${queries}`,
    options,
  );
  return res.data.data;
};

export const getProductByIdApi = async (
  id: string,
  options?: AxiosRequestConfig,
): Promise<{ product: Product }> => {
  const res = await http.get<ApiResponse<{ product: Product }>>(
    `/product/${id}`,
    options,
  );
  return res.data.data;
};

export const getProductBySlugApi = async (
  slug: string,
  options?: AxiosRequestConfig,
): Promise<{ product: Product }> => {
  const res = await http.get<ApiResponse<{ product: Product }>>(
    `/product/slug/${slug}`,
    options,
  );
  return res.data.data;
};

export const likeProductApi = async (id: string): Promise<EmptyResponse> => {
  const res = await http.post<ApiResponse<EmptyResponse>, void>(
    `/product/like/${id}`,
  );
  return res.data.data;
};

export const addProductApi = async (
  product: FormData,
): Promise<EmptyResponse> => {
  const res = await http.post<ApiResponse<EmptyResponse>, FormData>(
    "/admin/product/add",
    product,
  );
  return res.data.data;
};

export const editProductApi = async ({
  product,
  id,
}: EditProductRequest): Promise<EmptyResponse> => {
  const res = await http.patch<ApiResponse<EmptyResponse>, FormData>(
    `/admin/product/update/${id}`,
    product,
  );
  return res.data.data;
};

export const deleteProductApi = async (id: string): Promise<EmptyResponse> => {
  const res = await http.delete<ApiResponse<EmptyResponse>>(
    `/admin/product/remove/${id}`,
  );
  return res.data.data;
};
