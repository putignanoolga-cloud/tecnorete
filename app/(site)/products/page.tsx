import { db } from "@/lib/db";
import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

async function getProducts(category?: string, search?: string) {
  const where: any = { published: true };
  if (category) where.category = category;
  if (search) where.name = { contains: search, mode: "insensitive" };
  return db.product.findMany({ where, orderBy: { createdAt: "desc" } });
}

async function getCategories() {
  const products = await db.product.findMany({ where: { published: true }, select: { category: true } });
  return [...new Set(products.map(p => p.category).filter(Boolean))] as string[];
}

interface Props {
  searchParams: Promise<{ category?: string; search?: string }>;
}

export default async function ProductsPage({ searchParams }: Props) {
  const { category, search } = await searchParams;
  const [products, categories] = await Promise.all([
    getProducts(category, search),
    getCategories(),
  ]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">I nostri prodotti</h1>
          <p className="text-lg text-indigo-200">Scopri la nostra selezione completa</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <form className="flex-1">
            <input
              type="search"
              name="search"
              defaultValue={search}
              placeholder="Cerca prodotti..."
              className="w-full h-10 px-4 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </form>
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <Link
                href="/products"
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${!category ? "bg-primary text-white" : "bg-white text-gray-700 hover:bg-gray-100 border"}`}
              >
                Tutti
              </Link>
              {categories.map(cat => (
                <Link
                  key={cat}
                  href={`/products?category=${cat}`}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${category === cat ? "bg-primary text-white" : "bg-white text-gray-700 hover:bg-gray-100 border"}`}
                >
                  {cat}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Results */}
        {products.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            <p className="text-xl">Nessun prodotto trovato</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => {
              const images = product.images as string[];
              return (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="group bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative aspect-square bg-gray-50 overflow-hidden">
                    {images[0] ? (
                      <Image src={images[0]} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-gray-200">
                        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    )}
                    {product.comparePrice && (
                      <Badge className="absolute top-2 left-2 bg-red-500 text-white text-xs">
                        -{Math.round((1 - product.price / product.comparePrice!) * 100)}%
                      </Badge>
                    )}
                  </div>
                  <div className="p-4">
                    {product.category && <p className="text-xs text-primary font-medium uppercase mb-1">{product.category}</p>}
                    <h3 className="font-semibold text-gray-900 group-hover:text-primary transition-colors mb-2 line-clamp-2">{product.name}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-gray-900">{formatPrice(product.price)}</span>
                      {product.comparePrice && (
                        <span className="text-sm text-gray-400 line-through">{formatPrice(product.comparePrice)}</span>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
