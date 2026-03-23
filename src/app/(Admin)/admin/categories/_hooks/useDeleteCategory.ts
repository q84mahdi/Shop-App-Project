import { deleteCategoryApi } from "@/services/categoriesServices";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function useDeleteCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCategoryApi,

    onSuccess: ({ message }) => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      toast.success(message);
    },

    onError: (error) => {
      const message =
        error instanceof Error ? error.message : "خطا در حذف دسته‌بندی";
      toast.error(message);
    },
  });
}
