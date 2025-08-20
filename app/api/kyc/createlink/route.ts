import { NextResponse } from "next/server";
import { CREATE_WEBSDK_URL, SUMSUB_APP_TOKEN } from "@/utils/config";
import { generateAccessSig } from "@/utils/signature";

// ✅ Add this line to fix Edge Runtime compatibility
export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const { userId } = await request.json();
    if (!CREATE_WEBSDK_URL || !SUMSUB_APP_TOKEN) {
      console.error("Missing required configuration");
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 },
      );
    }

    console.log("Making request to:", CREATE_WEBSDK_URL);
    console.log("config================");

    const config = generateAccessSig(userId);

    console.log("config================", config);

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

    // Log the raw response for debugging
    console.log("Raw response:", {
      status: response.status,
      statusText: response.statusText,
      headers: Object.fromEntries(response.headers.entries()),
      body: responseText,
    });

    if (!response.ok) {
      console.error("Error from KYC service:", {
        status: response.status,
        statusText: response.statusText,
        body: responseText,
      });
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
      console.error("Failed to parse JSON response:", parseError);
      return NextResponse.json(
        {
          error: "Invalid response from KYC service",
          details: "Received non-JSON response",
        },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("Error in KYC endpoint:", error);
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
