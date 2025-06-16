import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const requestData = await request.json();
    console.log("requestData", requestData);
    return NextResponse.json(
      { message: requestData, data: "data" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Create Link Error:", error);
    return NextResponse.json(
      { error: "Failed to create link" },
      { status: 500 },
    );
  }
}
