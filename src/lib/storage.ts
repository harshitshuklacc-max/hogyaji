import { createClient, SupabaseClient } from "@supabase/supabase-js";

export const BUCKET = process.env.SUPABASE_BUCKET || process.env.NEXT_PUBLIC_SUPABASE_BUCKET || "education-hub";

function isValidKey(key?: string): boolean {
  if (!key) return false;
  if (key.includes("ADD_") || key.includes("your-")) return false;
  if (key.startsWith("http")) return false;
  return key.length > 20;
}

function getAdminClient(): SupabaseClient {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !isValidKey(key)) {
    throw new Error(
      "Invalid SUPABASE_SERVICE_ROLE_KEY. Use the service_role secret from Supabase → Settings → API (not the REST URL or publishable key)."
    );
  }
  return createClient(url, key!, { auth: { persistSession: false } });
}

export function isStorageConfigured(): boolean {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  return !!(url && isValidKey(process.env.SUPABASE_SERVICE_ROLE_KEY));
}

export function getPublicUrl(path: string): string {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  return `${url}/storage/v1/object/public/${BUCKET}/${path}`;
}

export async function ensureBucket(): Promise<{ created: boolean; message: string }> {
  const supabase = getAdminClient();

  const { data: buckets, error: listError } = await supabase.storage.listBuckets();
  if (listError) {
    throw new Error(`Cannot list buckets: ${listError.message}. Check SUPABASE_SERVICE_ROLE_KEY.`);
  }

  const exists = buckets?.some((b) => b.id === BUCKET || b.name === BUCKET);
  if (exists) {
    return { created: false, message: `Bucket "${BUCKET}" already exists` };
  }

  const { error: createError } = await supabase.storage.createBucket(BUCKET, {
    public: true,
    fileSizeLimit: 104857600,
  });

  if (createError) {
    if (createError.message.toLowerCase().includes("already exists")) {
      return { created: false, message: "Bucket already exists" };
    }
    throw new Error(
      `Could not create bucket "${BUCKET}": ${createError.message}. ` +
      `Run supabase-storage-policies.sql in Supabase SQL Editor: ` +
      `https://supabase.com/dashboard/project/brvjjbjcophnzkladsgn/sql/new`
    );
  }

  return { created: true, message: `Bucket "${BUCKET}" created successfully` };
}

export async function uploadBuffer(
  buffer: Buffer,
  contentType: string,
  folder: string,
  fileName: string
): Promise<string> {
  await ensureBucket();
  const supabase = getAdminClient();
  const path = `${folder}/${Date.now()}-${fileName.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, buffer, {
    contentType,
    upsert: false,
    cacheControl: "31536000",
  });
  if (error) {
    if (error.message.toLowerCase().includes("not found")) {
      throw new Error(
        `Bucket "${BUCKET}" not found. Run supabase-storage-policies.sql in Supabase SQL Editor, then redeploy.`
      );
    }
    throw new Error(`Upload failed: ${error.message}`);
  }
  return getPublicUrl(path);
}

export async function uploadFile(file: File, folder: string): Promise<string> {
  const buf = Buffer.from(await file.arrayBuffer());
  const ext = file.name.split(".").pop() || "bin";
  return uploadBuffer(buf, file.type || "application/octet-stream", folder, `file.${ext}`);
}

export async function uploadFromUrl(sourceUrl: string, folder: string, fileName: string): Promise<string> {
  const res = await fetch(sourceUrl);
  if (!res.ok) throw new Error(`Failed to fetch image: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const contentType = res.headers.get("content-type") || "image/png";
  return uploadBuffer(buf, contentType, folder, fileName);
}

export async function deleteFile(url: string) {
  const supabase = getAdminClient();
  const marker = `/object/public/${BUCKET}/`;
  const idx = url.indexOf(marker);
  if (idx === -1) return;
  const path = url.slice(idx + marker.length);
  await supabase.storage.from(BUCKET).remove([path]);
}
