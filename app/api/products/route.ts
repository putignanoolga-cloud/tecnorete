import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { slugify } from "@/lib/utils";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const featured = searchParams.get("featured");
  const search = searchParams.get("search");
  const limit = parseInt(searchParams.get("limit") || "100");
  const page = parseInt(searchParams.get("page") || "1");

  const where: any = { published: true };
  if (category) where.category = category;
  if (featured === "true") where.featured = true;
  if (search) where.name = { contains: search, mode: "insensitive" };

  const [products, total] = await Promise.all([
    db.product.findMany({
      where,
      take: limit,
      skip: (page - 1) * limit,
      orderBy: { createdAt: "desc" },
    }),
    db.product.count({ where }),
  ]);

  return NextResponse.json({ products, total, page, limit });
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const slug = body.slug || slugify(body.name);

  const product = await db.product.create({
    data: {
      name: body.name,
      slug,
      description: body.description,
      price: parseFloat(body.price) || 0,
      comparePrice: body.comparePrice ? parseFloat(body.comparePrice) : null,
      images: body.images || [],
      videos: body.videos || [],
      category: body.category,
      tags: body.tags || [],
      variants: body.variants || [],
      specs: body.specs || [],
      featured: body.featured || false,
      published: body.published ?? true,
      stock: body.stock ? parseInt(body.stock) : null,
      sku: body.sku,
      metaTitle: body.metaTitle,
      metaDesc: body.metaDesc,
      metaKeywords: body.metaKeywords,
    },
  });
  return NextResponse.json(product, { status: 201 });
}
