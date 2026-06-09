import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const unreadOnly = searchParams.get("unread") === "true";
  const where = unreadOnly ? { read: false } : {};
  const submissions = await db.formSubmission.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(submissions);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const submission = await db.formSubmission.create({
    data: { formType: body.formType || "contact", data: body.data },
  });
  return NextResponse.json(submission, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id, read } = await req.json();
  const submission = await db.formSubmission.update({ where: { id }, data: { read } });
  return NextResponse.json(submission);
}
