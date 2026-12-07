import { NextResponse, type NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

// Runs BEFORE the matched pages render. A quick first check: no login cookie means
// "not logged in", so send the visitor to /login and remember where they wanted to go.
// (Each private page still checks the real session on the server; this is just the fast gate.)
export function proxy(request: NextRequest) {
  const sessionCookie = getSessionCookie(request);

  if (!sessionCookie) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", request.nextUrl.pathname + request.nextUrl.search);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

// Which URLs this proxy runs on
export const config = {
  matcher: ["/dashboard/:path*", "/equipment/:id", "/payment/:path*"],
};
