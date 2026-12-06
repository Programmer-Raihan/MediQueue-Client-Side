import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function proxy(request) {
  const session = await auth.api.getSession({
    headers: request.headers,
  });

 if (!session) {
  const loginUrl = new URL("/login", request.url);

  loginUrl.searchParams.set(
    "callbackUrl",
    request.nextUrl.pathname + request.nextUrl.search
  );

  return NextResponse.redirect(loginUrl);
}
}

export const config = {
  matcher: [
    "/add-tutor/:path*",
    "/my-tutors/:path*",
    "/tutors/:id",
    "/my-booked-sessions/:path*",
    "/profile/:path*",
  ],
};