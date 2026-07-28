import { addToCartApi } from "@/services/cartServices";
import { useMutation, useQueryClient } from "@tanstack/react-query";

/* ---------- Add To Cart Hook ---------- */

export default function useAddToCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addToCartApi,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
}
