import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { settings } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { uploadFile, isStorageConfigured } from "@/lib/storage";

export const maxDuration = 60;

export async function GET() {
  const [s] = await db.select().from(settings).where(eq(settings.key, "site")).limit(1);
  return NextResponse.json(s?.value || {});
}

export async function PUT(req: Request) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const fd = await req.formData();
    const [existing] = await db.select().from(settings).where(eq(settings.key, "site")).limit(1);
    const current = (existing?.value || {}) as Record<string, unknown>;

    async function handleFile(key: string, folder: string, arrayKey?: string) {
      const file = fd.get(key) as File | null;
      if (!file?.size) return;
      let url: string;
      if (isStorageConfigured()) {
        url = await uploadFile(file, folder);
      } else {
        return;
      }
      if (arrayKey) {
        const arr = (current[arrayKey] as string[]) || [];
        arr.push(url);
        current[arrayKey] = arr;
      } else {
        current[key] = url;
      }
    }

    await handleFile("logo", "logo");
    await handleFile("building1", "buildings");
    await handleFile("building2", "buildings");

    for (const [field, key] of [["building1Url", "building1"], ["building2Url", "building2"], ["logoUrl", "logo"]] as const) {
      const val = fd.get(field) as string;
      if (val) current[key] = val;
    }

    const heroImages: string[] = [];
    if (current.building1) heroImages.push(current.building1 as string);
    if (current.building2) heroImages.push(current.building2 as string);
    if (heroImages.length) current.heroImages = heroImages;

    for (const key of ["phone", "whatsapp", "instagram", "tagline", "footerText"]) {
      const val = fd.get(key);
      if (val) current[key] = val;
    }

    if (existing) await db.update(settings).set({ value: current }).where(eq(settings.key, "site"));
    else await db.insert(settings).values({ key: "site", value: current });
    return NextResponse.json(current);
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Save failed" }, { status: 500 });
  }
}
