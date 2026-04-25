import { addCouponApi } from "@/services/couponsServices";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function useAddCoupon() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addCouponApi,

    onSuccess: ({ message }) => {
      queryClient.invalidateQueries({ queryKey: ["coupons"] });
      toast.success(message);
    },

    onError: (error) => {
      const message =
        error instanceof Error ? error.message : "خطا در ثبت کد تخفیف جدید";
      toast.error(message);
    },
  });
}
