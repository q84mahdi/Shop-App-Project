import { getOtpApi } from "@/services/authServices";
import { useMutation } from "@tanstack/react-query";

export default function useGetOtp() {
  return useMutation({
    mutationFn: getOtpApi,
  });
}
