import { editProductApi } from "@/services/productsServices";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function useEditProduct(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: editProductApi,

    onSuccess: ({ message }) => {
      queryClient.invalidateQueries({ queryKey: ["single-product", id] });
      toast.success(message);
    },

    onError: (error) => {
      const message =
        error instanceof Error ? error.message : "خطا در آپدیت کردن محصول";
      toast.error(message);
    },
  });
}
