import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await db.product.findFirst({
    where: { OR: [{ id }, { slug: id }] },
  });
  if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(product);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await req.json();
  const product = await db.product.update({
    where: { id },
    data: {
      name: body.name,
      slug: body.slug,
      description: body.description,
      price: parseFloat(body.price) || 0,
      comparePrice: body.comparePrice ? parseFloat(body.comparePrice) : null,
      images: body.images || [],
      videos: body.videos || [],
      category: body.category,
      tags: body.tags || [],
      variants: body.variants || [],
      specs: body.specs || [],
      featured: body.featured,
      published: body.published,
      stock: body.stock ? parseInt(body.stock) : null,
      sku: body.sku,
      metaTitle: body.metaTitle,
      metaDesc: body.metaDesc,
      metaKeywords: body.metaKeywords,
    },
  });
  return NextResponse.json(product);
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  await db.product.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
