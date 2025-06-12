import { supabase } from "@/lib/supabase/supabaseClient";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    // Get the token from the URL search params
    const { searchParams } = new URL(request.url);
    const token = searchParams.get("token");

    if (!token) {
      return NextResponse.json({ error: "Token is required" }, { status: 400 });
    }

    // Verify the token and get the user
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser(token);

    if (userError) {
      throw userError;
    }

    // Get the session with the token
    const { data: sessionData, error: sessionError } =
      await supabase.auth.getSession();

    if (sessionError) {
      throw sessionError;
    }

    // Return the user data and tokens
    return NextResponse.json({
      email: user.email,
      refresh_token: sessionData.session?.refresh_token,
      access_token: sessionData.session?.access_token,
    });
  } catch (error: any) {
    console.error("Error confirming email:", error);
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}
