import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { gallery } from "@/lib/db/schema";
import { getSession } from "@/lib/auth";
import { z } from "zod";

const schema = z.object({
  fileName: z.string(),
  fileUrl: z.string().url(),
  mediaType: z.enum(["image", "video"]),
  category: z.string().default("General"),
  title: z.string().optional(),
});

export async function POST(req: Request) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = schema.parse(await req.json());
    const [item] = await db.insert(gallery).values({
      fileName: body.fileName,
      fileUrl: body.fileUrl,
      mediaType: body.mediaType,
      category: body.category,
      title: body.title || body.fileName,
    }).returning();
    return NextResponse.json(item);
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Failed" }, { status: 400 });
  }
}
