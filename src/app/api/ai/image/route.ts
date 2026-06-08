import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { gallery } from "@/lib/db/schema";
import { getSession } from "@/lib/auth";
import { generateImage } from "@/lib/ai";
import { isStorageConfigured } from "@/lib/storage";

export const maxDuration = 60;

export async function POST(req: Request) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { prompt } = await req.json();
  if (!prompt?.trim()) return NextResponse.json({ error: "Prompt required" }, { status: 400 });
  if (!isStorageConfigured()) {
    return NextResponse.json({ error: "Storage not configured. Add Supabase env vars to Vercel." }, { status: 503 });
  }
  try {
    const imageUrl = await generateImage(prompt);
    const [item] = await db.insert(gallery).values({
      fileName: `ai-${Date.now()}.png`,
      fileUrl: imageUrl,
      mediaType: "image",
      category: "AI Generated",
      title: prompt,
    }).returning();
    return NextResponse.json(item);
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Image generation failed" }, { status: 500 });
  }
}
