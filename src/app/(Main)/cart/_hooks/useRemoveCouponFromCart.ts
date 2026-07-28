import { removeCouponFromCartApi } from "@/services/cartServices";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function useRemoveCouponFromCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeCouponFromCartApi,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
}
