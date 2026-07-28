import { getPaymentApi, getPaymentsApi } from "@/services/paymentsServices";
import { useQuery } from "@tanstack/react-query";

/* ---------- Get Payments Hook ---------- */

export function useGetPayments(queries?: string) {
  return useQuery({
    queryKey: ["payments", queries],
    queryFn: () => getPaymentsApi(queries),
  });
}

/* ---------- Get Payment Hook ---------- */

export function useGetPayment(id: string) {
  return useQuery({
    queryKey: ["single-payment", id],
    queryFn: () => getPaymentApi(id),
    enabled: !!id,
  });
}
