import { logoutApi } from "@/services/authServices";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

/* ---------- Logout Hook ---------- */

export default function useLogout() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: logoutApi,

    onSuccess: () => {
      queryClient.removeQueries({ queryKey: ["user"] });

      toast.success("با موفقیت از حساب کاربری خود خارج شدید");

      router.replace("/");
    },

    onError: (error) => {
      const message =
        error instanceof Error ? error.message : "خطا در خروج از حساب کاربری";
      toast.error(message);
    },
  });
}
