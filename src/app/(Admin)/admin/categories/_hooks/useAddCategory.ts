import { addCategoryApi } from "@/services/categoriesServices";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function useAddCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addCategoryApi,

    onSuccess: ({ message }) => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      toast.success(message);
    },

    onError: (error) => {
      const message =
        error instanceof Error ? error.message : "خطا در ثبت دسته‌بندی جدید";
      toast.error(message);
    },
  });
}
