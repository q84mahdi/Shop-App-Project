import { deleteCouponApi } from "@/services/couponsServices";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function useDeleteCoupon() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCouponApi,

    onSuccess: ({ message }) => {
      queryClient.invalidateQueries({ queryKey: ["coupons"] });
      toast.success(message);
    },

    onError: (error) => {
      const message =
        error instanceof Error ? error.message : "خطا در حذف کد تخفیف";
      toast.error(message);
    },
  });
}
