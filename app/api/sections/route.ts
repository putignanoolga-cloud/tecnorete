import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const count = await db.section.count({ where: { pageId: body.pageId } });

  const section = await db.section.create({
    data: {
      pageId: body.pageId,
      type: body.type,
      title: body.title || body.type,
      content: body.content || {},
      order: body.order ?? count,
      visible: body.visible ?? true,
    },
  });
  return NextResponse.json(section, { status: 201 });
}
