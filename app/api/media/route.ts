import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { saveFile } from "@/lib/upload";

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const folder = searchParams.get("folder");
  const where = folder ? { folder } : {};
  const media = await db.media.findMany({ where, orderBy: { createdAt: "desc" } });
  return NextResponse.json(media);
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const formData = await req.formData();
  const file = formData.get("file") as File;
  const folder = (formData.get("folder") as string) || "uploads";

  if (!file) return NextResponse.json({ error: "No file" }, { status: 400 });

  const buffer = Buffer.from(await file.arrayBuffer());
  const { filename, url, width, height, size } = await saveFile(
    buffer,
    file.name,
    file.type,
    folder
  );

  const media = await db.media.create({
    data: {
      filename,
      originalName: file.name,
      mimeType: file.type,
      size,
      url,
      folder,
      width,
      height,
    },
  });
  return NextResponse.json(media, { status: 201 });
}
