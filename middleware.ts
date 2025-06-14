import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { supabase } from "@/lib/supabase/supabaseClient";
import { publicPaths } from "./utils/constant";

export async function middleware(request: NextRequest) {
  // Get the pathname of the request
  const path = request.nextUrl.pathname;

  // Define public paths that don't require authentication
  // const isPublicPath =
  //   path === "/api/auth/login" || path === "/api/auth/register";

  // Get the authorization header
  const authHeader = request.headers.get("authorization");
  const token = authHeader?.split(" ")[1];

  // If it's a public path, allow the request
  if (publicPaths.includes(path)) {
    return NextResponse.next();
  }

  // if (isPublicPath) {
  //   return NextResponse.next();
  // }

  // If no token is provided, return unauthorized
  if (!token) {
    return NextResponse.json(
      { error: "Authentication required" },
      { status: 401 },
    );
  }

  try {
    // Verify the token with Supabase
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(token);

    if (error || !user) {
      return NextResponse.json(
        { error: "Invalid or expired token", user },
        { status: 401 },
      );
    }

    // Add user to request headers for use in API routes
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-user-id", user.id);
    requestHeaders.set("x-user-email", user.email || "");

    // Return the response with modified headers
    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });
  } catch (error) {
    console.error("Auth middleware error:", error);
    return NextResponse.json(
      { error: "Authentication failed" },
      { status: 401 },
    );
  }
}

// Configure which routes to run the middleware on
export const config = {
  matcher: ["/api/:path*"],
  // matcher: ["/api/:path*"],
};
