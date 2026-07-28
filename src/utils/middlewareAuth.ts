import { NextRequest } from "next/server";
import toStringCookies from "./toStringCookies";
import { User } from "@/types/authTypes";

export default async function middlewareAuth(
  req: NextRequest,
): Promise<User | null> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/profile`, {
    method: "GET",
    credentials: "include",
    headers: {
      Cookie: toStringCookies(req.cookies),
    },
  });

  if (!res.ok) return null;

  const { data }: { data?: { user?: User } } = await res.json();

  return data?.user ?? null;
}
