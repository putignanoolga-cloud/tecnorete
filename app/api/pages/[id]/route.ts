import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const page = await db.page.findUnique({
    where: { id },
    include: { sections: { orderBy: { order: "asc" } } },
  });
  if (!page) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(page);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await req.json();
  const page = await db.page.update({
    where: { id },
    data: {
      title: body.title,
      slug: body.slug,
      description: body.description,
      published: body.published,
      metaTitle: body.metaTitle,
      metaDesc: body.metaDesc,
      metaKeywords: body.metaKeywords,
      ogImage: body.ogImage,
    },
  });
  return NextResponse.json(page);
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const page = await db.page.findUnique({ where: { id } });
  if (page?.isSystem) return NextResponse.json({ error: "Cannot delete system pages" }, { status: 400 });
  await db.page.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
