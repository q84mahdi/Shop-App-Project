import { addCouponToCartApi } from "@/services/cartServices";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function useAddCouponToCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addCouponToCartApi,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
}
