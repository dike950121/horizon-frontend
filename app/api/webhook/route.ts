import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
// import { join } from "path";
import { getAuthenticatedUser } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const requestData = await request.json();
    console.log(requestData);
    return NextResponse.json({ message: requestData, data: "data" });
  } catch (error) {
    console.error("test: ", error);
    return NextResponse.json({ error: "test error" }, { status: 500 });
  }
}
