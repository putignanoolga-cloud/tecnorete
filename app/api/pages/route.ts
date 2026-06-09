import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  const pages = await db.page.findMany({
    orderBy: { createdAt: "asc" },
    include: { sections: { orderBy: { order: "asc" } } },
  });
  return NextResponse.json(pages);
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const page = await db.page.create({
    data: {
      title: body.title,
      slug: body.slug,
      description: body.description,
      published: body.published ?? true,
      metaTitle: body.metaTitle,
      metaDesc: body.metaDesc,
      metaKeywords: body.metaKeywords,
      ogImage: body.ogImage,
    },
  });
  return NextResponse.json(page, { status: 201 });
}
