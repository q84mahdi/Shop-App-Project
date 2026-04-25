import { addProductApi } from "@/services/productsServices";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function useAddProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addProductApi,

    onSuccess: ({ message }) => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success(message);
    },

    onError: (error) => {
      const message =
        error instanceof Error ? error.message : "خطا در ثبت محصول جدید";
      toast.error(message);
    },
  });
}
