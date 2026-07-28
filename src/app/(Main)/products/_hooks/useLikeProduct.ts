import { likeProductApi } from "@/services/productsServices";
import { useMutation } from "@tanstack/react-query";

export default function useLikeProduct() {
  return useMutation({
    mutationFn: likeProductApi,
  });
}
