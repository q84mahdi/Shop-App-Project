import { checkOtpApi } from "@/services/authServices";
import { useMutation } from "@tanstack/react-query";

export default function useCheckOtp() {
  return useMutation({
    mutationFn: checkOtpApi,
  });
}
