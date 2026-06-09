import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { deleteFile } from "@/lib/upload";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const { alt } = await req.json();
  const media = await db.media.update({ where: { id }, data: { alt } });
  return NextResponse.json(media);
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const media = await db.media.findUnique({ where: { id } });
  if (media) {
    await deleteFile(media.url);
    await db.media.delete({ where: { id } });
  }
  return NextResponse.json({ success: true });
}
