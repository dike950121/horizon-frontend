import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase/supabaseClient";

// ✅ Add this line to fix Edge Runtime compatibility
export const runtime = 'nodejs';

export async function GET(request: Request) {
  try {
    console.log("🚀 [KYC-DOCUMENTS-API] Starting to fetch KYC documents...");
    
    // Get the current user's session from the Authorization header
    const authHeader = request.headers.get("Authorization");
    console.log("🔐 [KYC-DOCUMENTS-API] Auth header received:", {
      hasHeader: !!authHeader,
      startsWithBearer: authHeader?.startsWith("Bearer "),
      headerLength: authHeader?.length
    });
    
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      console.error("❌ [KYC-DOCUMENTS-API] Invalid authorization header");
      return NextResponse.json(
        { error: "Authorization header required" },
        { status: 401 }
      );
    }

    const token = authHeader.split(" ")[1];
    console.log("🔑 [KYC-DOCUMENTS-API] Token extracted, length:", token?.length);
    
    // Verify the JWT token and get user information
    console.log("🔍 [KYC-DOCUMENTS-API] Verifying JWT token...");
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      console.error("❌ [KYC-DOCUMENTS-API] Authentication error:", authError);
      return NextResponse.json(
        { error: "Invalid or expired token" },
        { status: 401 }
      );
    }

    console.log("✅ [KYC-DOCUMENTS-API] Authenticated user:", {
      id: user.id,
      email: user.email
    });

    // List files in the user's KYC documents folder
    console.log("📁 [KYC-DOCUMENTS-API] Listing KYC documents for user...");
    
    // First, list the folders (document types) for the user
    const { data: folders, error: listFoldersError } = await supabase.storage
      .from("kyc-documents")
      .list(user.id, {
        limit: 100,
        offset: 0
      });

    if (listFoldersError) {
      console.error("❌ [KYC-DOCUMENTS-API] Error listing folders:", listFoldersError);
      return NextResponse.json(
        { error: "Failed to list document folders" },
        { status: 500 }
      );
    }

    console.log("📁 [KYC-DOCUMENTS-API] Found folders:", folders);

    // Group files by document type and get public URLs
    const documents: Record<string, { url: string; filename: string; uploadedAt: string }> = {};
    
    if (folders && folders.length > 0) {
      for (const folder of folders) {
        if (folder.name && ['id-proof', 'address-proof', 'selfie'].includes(folder.name)) {
          console.log(`🔍 [KYC-DOCUMENTS-API] Processing folder: ${folder.name}`);
          
          // List files in this specific folder
          const { data: files, error: listFilesError } = await supabase.storage
            .from("kyc-documents")
            .list(`${user.id}/${folder.name}`, {
              limit: 100,
              offset: 0
            });

          if (listFilesError) {
            console.error(`❌ [KYC-DOCUMENTS-API] Error listing files in ${folder.name}:`, listFilesError);
            continue;
          }

          if (files && files.length > 0) {
            // Get the first file (assuming one file per document type)
            const file = files[0];
            console.log(`📄 [KYC-DOCUMENTS-API] Found file in ${folder.name}:`, file.name);
            
            // Get public URL for the file
            const { data: { publicUrl } } = supabase.storage
              .from("kyc-documents")
              .getPublicUrl(`${user.id}/${folder.name}/${file.name}`);
            
            documents[folder.name] = {
              url: publicUrl,
              filename: file.name,
              uploadedAt: file.created_at || new Date().toISOString()
            };
          }
        }
      }
    }

    console.log("✅ [KYC-DOCUMENTS-API] Documents fetched successfully:", {
      documentCount: Object.keys(documents).length,
      documentTypes: Object.keys(documents)
    });

    return NextResponse.json({
      success: true,
      documents,
      userId: user.id
    });
  } catch (error) {
    console.error("💥 [KYC-DOCUMENTS-API] Unexpected error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
