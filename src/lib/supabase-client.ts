"use client";

import { createClient } from "@supabase/supabase-js";

const BUCKET = process.env.NEXT_PUBLIC_SUPABASE_BUCKET || "education-hub";

export function getBrowserSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("Supabase not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to Vercel.");
  return createClient(url, key);
}

export async function uploadFileDirect(file: File, folder: string): Promise<string> {
  const supabase = getBrowserSupabase();
  const ext = file.name.split(".").pop() || "bin";
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
    cacheControl: "31536000",
    upsert: false,
  });
  if (error) {
    const msg = error.message.toLowerCase();
    if (msg.includes("not found") || msg.includes("bucket")) {
      throw new Error(
        'Bucket "education-hub" not found. Run supabase-storage-policies.sql in Supabase SQL Editor first.'
      );
    }
    throw new Error(error.message);
  }

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

export function isClientStorageReady(): boolean {
  return !!(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}
