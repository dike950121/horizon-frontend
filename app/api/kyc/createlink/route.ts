import { NextResponse } from "next/server";
import { CREATE_WEBSDK_URL, SUMSUB_APP_TOKEN } from "@/utils/config";
import { generateAccessSig } from "@/utils/signature";
import { supabase } from "@/lib/supabase/supabaseClient";

// ✅ Add this line to fix Edge Runtime compatibility
export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    // Authenticate the user first
    const authHeader = request.headers.get("Authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "Authorization header required" },
        { status: 401 }
      );
    }

    const token = authHeader.split(" ")[1];
    
    // Verify the JWT token and get user information
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      return NextResponse.json(
        { error: "Invalid or expired token" },
        { status: 401 }
      );
    }

    const { userId } = await request.json();
    
    // Verify that the authenticated user is requesting their own KYC link
    if (userId !== user.id) {
      return NextResponse.json(
        { error: "Unauthorized: Can only create KYC link for your own account" },
        { status: 403 }
      );
    }

    if (!CREATE_WEBSDK_URL || !SUMSUB_APP_TOKEN) {
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 },
      );
    }

    const config = await generateAccessSig(userId);

    const response = await fetch(CREATE_WEBSDK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-app-token": SUMSUB_APP_TOKEN,
        "x-app-access-ts": config.ts,
        "x-app-access-sig": config.signature,
      },
      body: JSON.stringify({
        levelName: "id-only",
        ttlInSecs: 1800,
        userId,
      }),
    });

    const responseText = await response.text();

    if (!response.ok) {
      return NextResponse.json(
        {
          error: `KYC service error: ${response.status} ${response.statusText}`,
          details:
            responseText.length > 100
              ? responseText.substring(0, 100) + "..."
              : responseText,
        },
        { status: 502 }, // Bad Gateway since the external service failed
      );
    }

    try {
      const data = JSON.parse(responseText);
      return NextResponse.json(data);
    } catch (parseError) {
      return NextResponse.json(
        {
          error: "Invalid response from KYC service",
          details: "Received non-JSON response",
        },
        { status: 502 },
      );
    }
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to process KYC request",
        details: error instanceof Error ? error.stack : undefined,
      },
      { status: 500 },
    );
  }
}
