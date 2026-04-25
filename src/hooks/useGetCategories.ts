import {
  getCategoriesApi,
  getCategoryApi,
} from "@/services/categoriesServices";
import { useQuery } from "@tanstack/react-query";

/* ---------- Get Categories Hook ---------- */

export function useGetCategories(queries?: string) {
  return useQuery({
    queryKey: ["categories", queries],
    queryFn: () => getCategoriesApi(queries),
  });
}

/* ---------- Get Category Hook ---------- */

export function useGetCategory(id: string) {
  return useQuery({
    queryKey: ["single-category", id],
    queryFn: () => getCategoryApi(id),
    enabled: !!id,
  });
}
