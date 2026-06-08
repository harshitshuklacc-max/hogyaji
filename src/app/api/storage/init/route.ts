import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { ensureBucket, isStorageConfigured, BUCKET } from "@/lib/storage";

export async function POST() {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (!isStorageConfigured()) {
    return NextResponse.json({
      error: "SUPABASE_SERVICE_ROLE_KEY is missing or invalid.",
      hint: "Add the service_role secret (not publishable key, not REST URL) from Supabase → Settings → API",
    }, { status: 503 });
  }

  try {
    const result = await ensureBucket();
    return NextResponse.json({ success: true, bucket: BUCKET, ...result });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Init failed";
    return NextResponse.json({
      error: msg,
      hint: "Open Supabase SQL Editor and run supabase-storage-policies.sql to create the education-hub bucket manually.",
      sqlUrl: "https://supabase.com/dashboard/project/brvjjbjcophnzkladsgn/sql/new",
    }, { status: 500 });
  }
}
