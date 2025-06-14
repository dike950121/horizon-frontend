import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
// import { join } from "path";
import { getAuthenticatedUser } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    return NextResponse.json(
      {
        message: "hello",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("test: ", error);
    return NextResponse.json({ error: "test error" }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    return NextResponse.json(
      {
        message: "hello",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("test: ", error);
    return NextResponse.json({ error: "test error" }, { status: 500 });
  }
}
