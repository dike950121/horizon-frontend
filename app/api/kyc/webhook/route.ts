import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase/supabaseClient";

// ✅ Add this line to fix Edge Runtime compatibility
export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const requestData = await request.json();
    const { reviewStatus, reviewResult, externalUserId } = requestData;
    console.log(requestData);

    if (reviewStatus === "pending") {
      await supabase
        .from("users")
        .update({ kyc_status: "pending" })
        .eq("id", externalUserId);
    }
    if (reviewStatus === "completed") {
      console.log(reviewResult);
      if (reviewResult.reviewAnswer === "RED") {
        await supabase
          .from("users")
          .update({ kyc_status: "rejected" })
          .eq("id", externalUserId);
      } else {
        await supabase
          .from("users")
          .update({ kyc_status: "verified" })
          .eq("id", externalUserId);
      }
    }
    return NextResponse.json({ message: requestData, data: "data" });
  } catch (error) {
    console.error("test: ", error);
    return NextResponse.json({ error: "test error" }, { status: 500 });
  }
}
