import { getUserPaymentsApi } from "@/services/authServices";
import { useQuery } from "@tanstack/react-query";

export function useGetUserPayments(queries?: string) {
  return useQuery({
    queryKey: ["user-payments", queries],
    queryFn: () => getUserPaymentsApi(queries),
  });
}
