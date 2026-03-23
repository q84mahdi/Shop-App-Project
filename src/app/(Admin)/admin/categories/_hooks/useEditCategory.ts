import { editCategoryApi } from "@/services/categoriesServices";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function useEditCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: editCategoryApi,

    onSuccess: ({ message }, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["single-category", id] });
      toast.success(message);
    },

    onError: (error) => {
      const message =
        error instanceof Error ? error.message : "خطا در آپدیت کردن دسته‌بندی";
      toast.error(message);
    },
  });
}
