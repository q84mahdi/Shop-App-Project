import ProductCard from "./ProductCard";
import { getProductsApi } from "@/services/productsServices";
import { cookies } from "next/headers";
import toStringCookies from "@/utils/toStringCookies";
import queryString from "query-string";
import Pagination from "@/ui/Pagination";
import { AxiosRequestConfig } from "axios";

interface ProductsListProps {
  searchParams: Record<string, any>;
}

async function ProductsList({ searchParams }: ProductsListProps) {
  const cookieStore = await cookies();
  const strCookies = toStringCookies(cookieStore) as AxiosRequestConfig;

  const { data: products, pagination } = await getProductsApi(
    queryString.stringify(searchParams),
    strCookies,
  );

  if (!products || products.length <= 0)
    return (
      <span className="text-center text-lg text-black">محصولی یافت نشد.</span>
    );

  return (
    <div>
      <div className="grid grid-cols-1 gap-x-4 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center">
        <Pagination totalPages={pagination.totalPages} />
      </div>
    </div>
  );
}
export default ProductsList;
