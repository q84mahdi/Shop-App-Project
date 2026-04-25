import { completeProfileApi } from "@/services/authServices";
import { useMutation } from "@tanstack/react-query";

export default function useCompleteProfile() {
  return useMutation({
    mutationFn: completeProfileApi,
  });
}
