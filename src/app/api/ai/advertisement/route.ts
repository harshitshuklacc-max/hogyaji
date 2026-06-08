import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { aiContent } from "@/lib/db/schema";
import { getSession } from "@/lib/auth";
import { generateAdText } from "@/lib/ai";

export const maxDuration = 60;

export async function POST(req: Request) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { type, prompt } = await req.json();
  try {
    const content = await generateAdText(type || "admission", prompt || "");
    const [saved] = await db.insert(aiContent).values({ type, prompt, content }).returning();
    return NextResponse.json(saved);
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Generation failed" }, { status: 500 });
  }
}

export async function GET() {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { desc } = await import("drizzle-orm");
  const data = await db.select().from(aiContent).orderBy(desc(aiContent.createdAt));
  return NextResponse.json(data);
}
