import { useSearchParams } from "next/navigation";
import { useCallback } from "react";

/* ---------- Create Query String Hook ---------- */

export default function useCreateQueryString() {
  const searchParams = useSearchParams();

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const newParams = new URLSearchParams(searchParams.toString());
      newParams.set(name, value);

      return newParams.toString();
    },
    [searchParams],
  );

  return createQueryString;
}
