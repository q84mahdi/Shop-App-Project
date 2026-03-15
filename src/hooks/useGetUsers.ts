import { getUserInfoApi } from "@/services/authServices";
import { getUserApi, getUsersApi } from "@/services/usersServices";
import { useQuery } from "@tanstack/react-query";

/* ---------- Get Users Hook ---------- */

export function useGetUsers(queries?: string) {
  return useQuery({
    queryKey: ["users", queries],
    queryFn: () => getUsersApi(queries),
  });
}

/* ---------- Get User Hook ---------- */

export function useGetUser(id: string) {
  return useQuery({
    queryKey: ["single-user", id],
    queryFn: () => getUserApi(id),
    enabled: !!id,
  });
}

/* ---------- Get User Info Hook ---------- */

export function useGetUserInfo() {
  return useQuery({
    queryKey: ["user"],
    queryFn: () => getUserInfoApi(),
    retry: false,
    refetchOnWindowFocus: true,
  });
}
