import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/supabaseClient";

// ✅ Add this line to fix Edge Runtime compatibility
export const runtime = 'nodejs';

const DEFAULT_ADMIN_EMAIL = "admin@admin.com";
const DEFAULT_ADMIN_PASSWORD = "123456";

export async function GET() {
  return NextResponse.json({ message: "Admin init endpoint" });
}

export async function POST() {
  try {
    // Check if supabaseAdmin is available
    if (!supabaseAdmin) {
      return NextResponse.json(
        { error: "Admin operations not available. Missing service role key." },
        { status: 503 }
      );
    }

    // 1. Check if user exists in Auth
    console.log("Ensuring default admin...");

    const { data: users, error: listError } =
      await supabaseAdmin.auth.admin.listUsers();
    if (listError)
      return NextResponse.json({ error: listError.message }, { status: 500 });
    let user = users?.users.find((u: any) => u.email === DEFAULT_ADMIN_EMAIL);

    if (!user) {
      // 2. Create user in Auth
      const { data: newUser, error: createError } =
        await supabaseAdmin.auth.admin.createUser({
          email: DEFAULT_ADMIN_EMAIL,
          password: DEFAULT_ADMIN_PASSWORD,
          email_confirm: true,
        });
      if (createError)
        return NextResponse.json({ error: createError.message }, { status: 500 });
      user = newUser.user;
    }

    if (!user)
      return NextResponse.json(
        { error: "Failed to get or create admin user." },
        { status: 500 },
      );

    // 3. Ensure user is in users table with role 'admin'
    const { data: userRow, error: userRowError } = await supabaseAdmin
      .from("users")
      .select("*")
      .eq("id", user.id)
      .single();

    if (!userRow) {
      // Insert admin row
      const { error: insertError } = await supabaseAdmin
        .from("users")
        .insert([{ id: user.id, email: DEFAULT_ADMIN_EMAIL, role: "admin" }]);
      if (insertError)
        return NextResponse.json({ error: insertError.message }, { status: 500 });
    } else if (userRow.role !== "admin") {
      // Update role if needed
      const { error: updateError } = await supabaseAdmin
        .from("users")
        .update({ role: "admin" })
        .eq("id", user.id);
      if (updateError)
        return NextResponse.json({ error: updateError.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: "Default admin ensured.",
    });
  } catch (error) {
    console.error("Error in admin-init:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
