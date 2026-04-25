import { getProductByIdApi, getProductsApi } from "@/services/productsServices";
import { useQuery } from "@tanstack/react-query";

/* ---------- Get Products Hook ---------- */

export function useGetProducts(queries?: string) {
  return useQuery({
    queryKey: ["products", queries],
    queryFn: () => getProductsApi(queries),
  });
}

/* ---------- Get Product Hook ---------- */

export function useGetProduct(id: string) {
  return useQuery({
    queryKey: ["single-product", id],
    queryFn: () => getProductByIdApi(id),
    enabled: !!id,
  });
}
