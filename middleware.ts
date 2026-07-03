import { NextResponse, type NextRequest } from "next/server";

const PROTECTED_PREFIXES = [
  "/dashboard",
  "/editor",
  "/projects",
  "/skills",
  "/experience",
  "/analytics",
];

/**
 * Edge-safe route guard. It only checks for the presence of a NextAuth session
 * cookie so the middleware bundle never pulls in Node-only modules (mongoose).
 * Full authorization still happens in server components/actions via `auth()`.
 */
export function middleware(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;

  const isProtected = PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

  if (!isProtected) {
    return NextResponse.next();
  }

  const sessionToken =
    request.cookies.get("authjs.session-token")?.value ??
    request.cookies.get("__Secure-authjs.session-token")?.value;

  if (!sessionToken) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/editor/:path*",
    "/projects/:path*",
    "/skills/:path*",
    "/experience/:path*",
    "/analytics/:path*",
  ],
};
