import { updateProfileApi } from "@/services/authServices";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProfileApi,

    onSuccess: ({ message }) => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
      toast.success(message);
    },

    onError: (error) => {
      const message =
        error instanceof Error ? error.message : "خطا در تغییر اطلاعات کاربری";
      toast.error(message);
    },
  });
}
