import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
// import { join } from "path";
import { getAuthenticatedUser } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const { user } = await request.json();
    if (!user) {
      return NextResponse.json({ error: "error" }, { status: 400 });
    }

    return NextResponse.json(user, { status: 200 });
  } catch (error) {
    console.error("test: ", error);
    return NextResponse.json({ error: "test error" }, { status: 500 });
  }
}
