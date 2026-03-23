"use client";

import { useGetProducts } from "@/hooks/useGetProducts";
import Loader from "@/ui/Loader";
import { useSearchParams } from "next/navigation";
import Pagination from "@/ui/Pagination";
import ProductsTable from "./ProductsTable";

function ProductsPageClient() {
  const searchParams = useSearchParams();
  const queries = searchParams.toString();
  const { isLoading, data } = useGetProducts(queries);
  const { data: products, pagination } = data || {};

  return (
    <div>
      {isLoading && <Loader />}

      {!isLoading && (!products || products.length <= 0) && (
        <div className="mt-4 flex items-center justify-center text-black">
          محصولی یافت نشد.
        </div>
      )}

      {!isLoading && products && products.length > 0 && (
        <ProductsTable products={products} />
      )}

      {!isLoading && products && products.length > 0 && (
        <div className="mt-6 flex items-center justify-center">
          <Pagination totalPages={pagination?.totalPages ?? 1} />
        </div>
      )}
    </div>
  );
}

export default ProductsPageClient;
