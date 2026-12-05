import { NextResponse } from "next/server";
import { decrypt } from "@/lib/session-crypto";
import { ROLE_HOME } from "@/lib/definitions";

const protectedPrefixes = ["/admin", "/manager", "/editor", "/dashboard"];
const publicRoutes = ["/login"];

export default async function proxy(req) {
  const path = req.nextUrl.pathname;
  const isProtectedRoute = protectedPrefixes.some(
    (prefix) => path === prefix || path.startsWith(`${prefix}/`),
  );
  const isPublicRoute = publicRoutes.includes(path);

  const cookie = req.cookies.get("session")?.value;
  const session = await decrypt(cookie);
  const isAuthenticated = Boolean(session?.userId);

  if (isProtectedRoute && !isAuthenticated) {
    return NextResponse.redirect(new URL("/login", req.nextUrl));
  }

  if (isPublicRoute && isAuthenticated && session?.role) {
    const home = ROLE_HOME[session.role] ?? "/dashboard";
    return NextResponse.redirect(new URL(home, req.nextUrl));
  }

  if (isAuthenticated && session?.role) {
    const role = session.role;
    const roleHome = ROLE_HOME[role];

    if (path.startsWith("/admin") && role !== "admin" && path !== roleHome) {
      return NextResponse.redirect(new URL(roleHome, req.nextUrl));
    }
    if (
      path.startsWith("/manager") &&
      role !== "manager" &&
      path !== roleHome
    ) {
      return NextResponse.redirect(new URL(roleHome, req.nextUrl));
    }
    if (path.startsWith("/editor") && role !== "editor" && path !== roleHome) {
      return NextResponse.redirect(new URL(roleHome, req.nextUrl));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$).*)"],
};
