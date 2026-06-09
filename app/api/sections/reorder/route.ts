import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function PUT(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { sections } = await req.json();
  await Promise.all(
    sections.map(({ id, order }: { id: string; order: number }) =>
      db.section.update({ where: { id }, data: { order } })
    )
  );
  return NextResponse.json({ success: true });
}
