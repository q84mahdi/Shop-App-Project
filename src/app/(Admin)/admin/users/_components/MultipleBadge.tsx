import { useGetProduct } from "@/hooks/useGetProducts";
import Link from "next/link";

interface MultipleBadgeProps {
  productId: string;
  variant: "primary" | "secondary";
}

const MultipleBadge = ({ productId, variant }: MultipleBadgeProps) => {
  const { isLoading, data: product } = useGetProduct(productId);

  if (isLoading || !product) return null;

  const renderUI = () => {
    switch (variant) {
      case "primary":
        return (
          <Link href={`/admin/products/${product.product._id}`}>
            <span className="badge badge--primary text-base">
              {product.product?.title ?? "نامشخص"}
            </span>
          </Link>
        );

      case "secondary":
        return (
          <span className="badge badge--secondary rounded-lg">
            {product.product.title}
          </span>
        );

      default:
        break;
    }
  };

  return renderUI();
};

export default MultipleBadge;
