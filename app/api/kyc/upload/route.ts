import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase/supabaseClient";

// ✅ Add this line to fix Edge Runtime compatibility
export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    console.log("🚀 [KYC-UPLOAD-API] Starting KYC document upload...");
    
    const formData = await request.formData();
    const file = formData.get("files") as File;
    const documentType = formData.get("documentType") as string;

    console.log("📋 [KYC-UPLOAD-API] Form data received:", {
      hasFile: !!file,
      fileName: file?.name,
      fileSize: file?.size,
      fileType: file?.type,
      documentType
    });

    if (!file || !documentType) {
      console.error("❌ [KYC-UPLOAD-API] Missing required fields");
      return NextResponse.json(
        { error: "File and document type are required" },
        { status: 400 },
      );
    }

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
    if (!allowedTypes.includes(file.type)) {
      console.error("❌ [KYC-UPLOAD-API] Invalid file type:", file.type);
      return NextResponse.json(
        {
          error: "Invalid file type. Only JPG, PNG, and PDF files are allowed",
        },
        { status: 400 },
      );
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      console.error("❌ [KYC-UPLOAD-API] File too large:", file.size);
      return NextResponse.json(
        { error: "File size should not exceed 5MB" },
        { status: 400 },
      );
    }

    // Get the current user's session from the Authorization header
    const authHeader = request.headers.get("Authorization");
    console.log("🔐 [KYC-UPLOAD-API] Auth header received:", {
      hasHeader: !!authHeader,
      startsWithBearer: authHeader?.startsWith("Bearer "),
      headerLength: authHeader?.length
    });
    
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      console.error("❌ [KYC-UPLOAD-API] Invalid authorization header");
      return NextResponse.json(
        { error: "Authorization header required" },
        { status: 401 }
      );
    }

    const token = authHeader.split(" ")[1];
    console.log("🔑 [KYC-UPLOAD-API] Token extracted, length:", token?.length);
    
    // Verify the JWT token and get user information
    console.log("🔍 [KYC-UPLOAD-API] Verifying JWT token...");
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      console.error("❌ [KYC-UPLOAD-API] Authentication error:", authError);
      return NextResponse.json(
        { error: "Invalid or expired token" },
        { status: 401 }
      );
    }

    console.log("✅ [KYC-UPLOAD-API] Authenticated user:", {
      id: user.id,
      email: user.email
    });

    // Convert file to buffer
    console.log("📦 [KYC-UPLOAD-API] Converting file to buffer...");
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Generate a unique filename with user ID
    const timestamp = Date.now();
    const userId = user.id;
    const filename = `${userId}/${documentType}/${timestamp}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
    
    console.log("📝 [KYC-UPLOAD-API] Generated filename:", filename);

    // Upload to Supabase Storage
    console.log("☁️ [KYC-UPLOAD-API] Uploading to Supabase storage...");
    const { data, error } = await supabase.storage
      .from("kyc-documents")
      .upload(filename, buffer, {
        contentType: file.type,
        upsert: false,
      });

    if (error) {
      console.error("❌ [KYC-UPLOAD-API] Storage error:", error);
      return NextResponse.json(
        { error: error.message || "Failed to upload document" },
        { status: error.name === "storage_unknown_error" ? 403 : 500 },
      );
    }

    // Get public URL
    console.log("🔗 [KYC-UPLOAD-API] Getting public URL...");
    const {
      data: { publicUrl },
    } = supabase.storage.from("kyc-documents").getPublicUrl(data.path);

    console.log("✅ [KYC-UPLOAD-API] Document uploaded successfully:", {
      filename: file.name,
      path: data.path,
      url: publicUrl
    });

    return NextResponse.json({
      success: true,
      url: publicUrl,
      path: data.path,
      filename: file.name,
    });
  } catch (error) {
    console.error("💥 [KYC-UPLOAD-API] Unexpected error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
