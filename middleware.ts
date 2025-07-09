import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { supabase } from "@/lib/supabase/supabaseClient";
import { publicPaths } from "./utils/constant";

export async function middleware(request: NextRequest) {
  // Get the pathname of the request
  const path = request.nextUrl.pathname;

  // If it's a public path, allow the request
  if (publicPaths.includes(path)) {
    return NextResponse.next();
  }

  // Check if it's an admin page
  const isAdminPage = path.startsWith("/admin");

  // For admin pages, we need to check authentication and role
  if (isAdminPage) {
    // Get the authorization header (for API requests)
    const authHeader = request.headers.get("Authorization");
    const token = authHeader?.split(" ")[1];

    // For client-side navigation, we'll let the client-side protection handle it
    // The middleware will only block direct server requests without proper headers
    if (!token) {
      // Allow the request to proceed - client-side protection will handle redirects
      return NextResponse.next();
    }

    try {
      // Verify the token with Supabase
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser(token);

      if (error || !user) {
        // Allow the request to proceed - client-side protection will handle redirects
        return NextResponse.next();
      }

      // Check if user is admin by querying the users table
      const { data: userData, error: userError } = await supabase
        .from("users")
        .select("role, status")
        .eq("email", user.email)
        .single();

      if (
        userError ||
        !userData ||
        userData.role !== "admin" ||
        userData.status === "blocked"
      ) {
        // Allow the request to proceed - client-side protection will handle redirects
        return NextResponse.next();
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
      console.error("Admin auth middleware error:", error);
      // Allow the request to proceed - client-side protection will handle redirects
      return NextResponse.next();
    }
  }

  // For API routes, use the existing logic
  if (path.startsWith("/api/")) {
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

  // For all other routes, allow access
  return NextResponse.next();
}

// Configure which routes to run the middleware on
export const config = {
  matcher: ["/api/:path*", "/admin/:path*"],
};
