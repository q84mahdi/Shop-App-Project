import { getCouponApi, getCouponsApi } from "@/services/couponsServices";
import { useQuery } from "@tanstack/react-query";

/* ---------- Get Coupons Hook ---------- */

export function useGetCoupons(queries?: string) {
  return useQuery({
    queryKey: ["coupons", queries],
    queryFn: () => getCouponsApi(queries),
  });
}

/* ---------- Get Coupon Hook ---------- */

export function useGetCoupon(id: string) {
  return useQuery({
    queryKey: ["single-coupon", id],
    queryFn: () => getCouponApi(id),
    enabled: !!id,
  });
}
