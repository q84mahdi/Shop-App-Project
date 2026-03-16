import { deleteProductFromCartApi } from "@/services/cartServices";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function useDeleteProductFromCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProductFromCartApi,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
}
