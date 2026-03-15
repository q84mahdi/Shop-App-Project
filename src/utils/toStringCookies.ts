import { RequestCookies } from "next/dist/compiled/@edge-runtime/cookies";
import { ReadonlyRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies";

export default function toStringCookies(
  cookies: RequestCookies | ReadonlyRequestCookies,
) {
  let strCookie = "";

  cookies.getAll().forEach((cookie) => {
    strCookie += `${cookie.name}=${cookie.value}; `;
  });

  return strCookie.trim();
}
