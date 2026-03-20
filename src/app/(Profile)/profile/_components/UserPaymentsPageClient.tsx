"use client";

import Loader from "@/ui/Loader";
import { useSearchParams } from "next/navigation";
import PaymentsTable from "./PaymentsTable";
import Pagination from "@/ui/Pagination";
import { useGetUserPayments } from "../_hooks/useGetUserPayments";

function UserPaymentsPageClient() {
  const searchParams = useSearchParams();
  const queries = searchParams.toString();

  const { isLoading, data } = useGetUserPayments(queries);
  const { data: payments, pagination } = data || {};

  return (
    <div>
      {isLoading && <Loader />}

      {!isLoading && (!payments || payments.length <= 0) && (
        <div className="mt-4 flex items-center justify-center text-black">
          تراکنشی یافت نشد.
        </div>
      )}

      {!isLoading && payments && payments.length > 0 && (
        <PaymentsTable payments={payments} />
      )}

      {!isLoading && payments && payments.length > 0 && (
        <div className="mt-6 flex items-center justify-center">
          <Pagination totalPages={pagination?.totalPages ?? 0} />
        </div>
      )}
    </div>
  );
}

export default UserPaymentsPageClient;
