import { deleteProductApi } from "@/services/productsServices";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProductApi,

    onSuccess: ({ message }) => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success(message);
    },

    onError: (error) => {
      const message =
        error instanceof Error ? error.message : "خطا در حذف محصول";
      toast.error(message);
    },
  });
}
