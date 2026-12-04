
import { NextResponse } from "next/server";

export function proxy(request) {
  // Backend JWT cookie is not readable on the frontend domain.
  // Protected API routes must verify JWT on the backend.

  const protectedRoutes = [
    "/create-event",
    "/manage-events",
    "/joined-events",
  ];

  const isProtectedRoute = protectedRoutes.some((route) =>
    request.nextUrl.pathname.startsWith(route)
  );

  if (isProtectedRoute) {
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/create-event/:path*",
    "/manage-events/:path*",
    "/joined-events/:path*",
  ],
};
