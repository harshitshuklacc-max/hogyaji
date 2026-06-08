import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { uploadFile, isStorageConfigured } from "@/lib/storage";

export const maxDuration = 60;

export async function POST(req: Request) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!isStorageConfigured()) {
    return NextResponse.json({
      error: "Storage not configured. Add SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY to Vercel.",
    }, { status: 503 });
  }
  try {
    const fd = await req.formData();
    const file = fd.get("file") as File;
    const folder = (fd.get("folder") as string) || "uploads";
    if (!file?.size) return NextResponse.json({ error: "No file provided" }, { status: 400 });
    const url = await uploadFile(file, folder);
    return NextResponse.json({ url });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Upload failed" }, { status: 500 });
  }
}
