import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase/supabaseClient";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // Validate required fields
    if (!email || !password) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Check if user already exists
    const { data: existingUser, error: existingUserError } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .single();

    if (existingUser) {
      return NextResponse.json(
        { error: "User already exists" },
        { status: 400 },
      );
    } else if (existingUserError) {
      return NextResponse.json(
        { error: "Error checking user existence" },
        { status: 500 },
      );
    }

    // Create user in database
    const { data: newUser, error: newUserError } = await supabase
      .from("users")
      .insert({ email })
      .select()
      .single();

    if (newUserError) {
      return NextResponse.json(
        { error: "Error creating user" },
        { status: 500 },
      );
    }

    // Sign up the user with Supabase
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/callback`,
      },
    });

    if (error) {
      console.error("Registration error:", error);
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    // Return success response
    return NextResponse.json({
      user: data.user,
      message:
        "Registration successful. Please check your email for verification.",
    });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
