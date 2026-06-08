"use client";

import { uploadFileDirect, isClientStorageReady } from "./supabase-client";

const BUCKET_HINT =
  'Bucket not found. In Supabase SQL Editor run the file "supabase-storage-policies.sql", then try again.';

async function ensureBucketReady(): Promise<void> {
  const res = await fetch("/api/storage/init", { method: "POST" });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || data.hint || BUCKET_HINT);
  }
}

export async function uploadMedia(file: File, folder: string): Promise<string> {
  await ensureBucketReady();

  // Server upload first (creates bucket + uses service role — most reliable on Vercel)
  const fd = new FormData();
  fd.append("file", file);
  fd.append("folder", folder);
  const serverRes = await fetch("/api/upload", { method: "POST", body: fd });
  const serverData = await serverRes.json();
  if (serverRes.ok && serverData.url) {
    return serverData.url;
  }

  // Fallback: direct browser upload
  if (isClientStorageReady()) {
    try {
      return await uploadFileDirect(file, folder);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      if (msg.toLowerCase().includes("not found") || msg.toLowerCase().includes("bucket")) {
        throw new Error(BUCKET_HINT);
      }
      throw e;
    }
  }

  throw new Error(serverData.error || BUCKET_HINT);
}

export async function uploadMultiple(files: File[], folder: string): Promise<string[]> {
  return Promise.all(files.map((f) => uploadMedia(f, folder)));
}
