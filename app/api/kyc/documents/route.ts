import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase/supabaseClient";

// ✅ Add this line to fix Edge Runtime compatibility
export const runtime = 'nodejs';

export async function GET(request: Request) {
  try {
    // Get the current user's session from the Authorization header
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

    // List files in the user's KYC documents folder
    
    // First, list the folders (document types) for the user
    const { data: folders, error: listFoldersError } = await supabase.storage
      .from("kyc-documents")
      .list(user.id, {
        limit: 100,
        offset: 0
      });

    if (listFoldersError) {
      return NextResponse.json(
        { error: "Failed to list document folders" },
        { status: 500 }
      );
    }

    // Group files by document type and get public URLs
    const documents: Record<string, { url: string; filename: string; uploadedAt: string }> = {};
    
    if (folders && folders.length > 0) {
      for (const folder of folders) {
        if (folder.name && ['id-proof', 'address-proof', 'selfie'].includes(folder.name)) {
          
          // List files in this specific folder
          const { data: files, error: listFilesError } = await supabase.storage
            .from("kyc-documents")
            .list(`${user.id}/${folder.name}`, {
              limit: 100,
              offset: 0
            });

          if (listFilesError) {
            continue;
          }

          if (files && files.length > 0) {
            // Get the first file (assuming one file per document type)
            const file = files[0];
            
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

    return NextResponse.json({
      success: true,
      documents,
      userId: user.id
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
