import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { getCookieKey } from "./config/brand";
import { JWT_KEYS } from "./config/jwt";

const AUTH_ROUTES = [
  "/auth/login",
  "/auth/forgot-password",
  "/auth/verify-otp",
  "/auth/update-password",
];
const PROTECTED_ROUTES_PREFIXES = ["/dashboard", "/user", "/settings"];
const PUBLIC_PATHS = ["/_next", "/static", "/favicon", "/api"];
const AUTH_COOKIE_NAME = getCookieKey(JWT_KEYS.ACCESS_TOKEN);
const FORGOT_FLOW_COOKIE = getCookieKey("forgot_flow");
const OTP_VERIFIED_COOKIE = getCookieKey("otp_verified");

function isAuthRoute(pathname: string): boolean {
  return AUTH_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(route + "/"),
  );
}

function isProtectedRoute(pathname: string): boolean {
  return PROTECTED_ROUTES_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(prefix + "/"),
  );
}

function isPublicPath(pathname: string): boolean {
  return PUBLIC_PATHS.some((p) => pathname.startsWith(p));
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isPublicPath(pathname)) {
    return NextResponse.next();
  }

  const hasAuthCookie = !!request.cookies.get(AUTH_COOKIE_NAME)?.value;

  if (isAuthRoute(pathname)) {
    if (hasAuthCookie) {
      const url = request.nextUrl.clone();
      url.pathname = "/dashboard";
      return NextResponse.redirect(url);
    }

    if (pathname === "/auth/verify-otp") {
      const hasForgotFlow = !!request.cookies.get(FORGOT_FLOW_COOKIE)?.value;
      if (!hasForgotFlow) {
        return NextResponse.redirect(new URL("/auth/login", request.url));
      }
    }
    if (pathname === "/auth/update-password") {
      const hasOtpVerified = !!request.cookies.get(OTP_VERIFIED_COOKIE)?.value;
      if (!hasOtpVerified) {
        return NextResponse.redirect(new URL("/auth/login", request.url));
      }
    }

    return NextResponse.next();
  }

  if (isProtectedRoute(pathname)) {
    if (!hasAuthCookie) {
      const url = request.nextUrl.clone();
      url.pathname = "/auth/login";
      url.searchParams.set("returnUrl", pathname);
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
