import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

const PROTECTED_PREFIXES = ["/dashboard", "/schedule", "/training-log", "/messages", "/settings"];
const ADMIN_PREFIXES = ["/admin"];
const COACH_PREFIXES = ["/coach"];
const PARENT_PREFIXES = ["/parents-dashboard"];
const AUTH_PREFIXES = ["/login", "/signup", "/forgot-password", "/reset-password"];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const isLoggedIn = !!token;
  const role = (token?.role as string) ?? "";

  if (AUTH_PREFIXES.some((p) => pathname.startsWith(p)) && isLoggedIn) {
    const dest =
      role === "admin" || role === "editor" ? "/admin"
      : role === "coach" ? "/coach"
      : role === "parent" ? "/parents-dashboard"
      : "/dashboard";
    return NextResponse.redirect(new URL(dest, req.url));
  }

  if (PROTECTED_PREFIXES.some((p) => pathname.startsWith(p)) && !isLoggedIn) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (ADMIN_PREFIXES.some((p) => pathname.startsWith(p))) {
    if (!isLoggedIn) return NextResponse.redirect(new URL("/login", req.url));
    if (!["admin", "editor"].includes(role)) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }

  if (COACH_PREFIXES.some((p) => pathname.startsWith(p))) {
    if (!isLoggedIn || !["coach", "admin"].includes(role)) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }

  if (PARENT_PREFIXES.some((p) => pathname.startsWith(p))) {
    if (!isLoggedIn || !["parent", "admin"].includes(role)) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
