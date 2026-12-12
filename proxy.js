import { NextResponse } from "next/server";
import { decrypt } from "@/lib/session-crypto";
import { ROLE_HOME } from "@/lib/definitions";

const protectedPrefixes = [
  "/admin",
  "/manage",
  "/manager",
  "/hr",
  "/worker",
  "/dashboard",
];
const publicRoutes = ["/login"];

const matchesPrefix = (path, prefix) =>
  path === prefix || path.startsWith(`${prefix}/`);

export default async function proxy(req) {
  const path = req.nextUrl.pathname;
  const isProtectedRoute = protectedPrefixes.some((prefix) =>
    matchesPrefix(path, prefix),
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
    const roleHome = ROLE_HOME[role] ?? "/login";

    const roleGuards = [
      { prefix: "/admin", allowed: "admin" },
      { prefix: "/manager", allowed: "manager" },
      { prefix: "/manage", allowed: "manage" },
      { prefix: "/hr", allowed: "hr" },
      { prefix: "/worker", allowed: "worker" },
    ];

    for (const guard of roleGuards) {
      if (
        matchesPrefix(path, guard.prefix) &&
        role !== guard.allowed &&
        path !== roleHome
      ) {
        return NextResponse.redirect(new URL(roleHome, req.nextUrl));
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$).*)"],
};
