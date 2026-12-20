import { NextResponse, type NextRequest } from "next/server";

const locales = ["bn", "en"];

/** Sends visitors without a language in the address to /bn or /en.
 *  Bangla is the default; English if the browser prefers it and not Bangla. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;
  const accept = request.headers.get("accept-language") ?? "";
  const lang = /\bbn\b/i.test(accept) || !/\ben\b/i.test(accept) ? "bn" : "en";
  request.nextUrl.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|.*\\..*).*)"],
};
