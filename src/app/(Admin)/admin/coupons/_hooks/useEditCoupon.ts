import { editCouponApi } from "@/services/couponsServices";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function useEditCoupon() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: editCouponApi,

    onSuccess: ({ message }, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["single-coupon", id] });
      toast.success(message);
    },

    onError: (error) => {
      const message =
        error instanceof Error ? error.message : "خطا در آپدیت کردن کد تخفیف";
      toast.error(message);
    },
  });
}
