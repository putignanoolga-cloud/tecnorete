import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";
import type { ProductsContent, ProductData } from "@/types";

interface Props {
  content: ProductsContent;
  products: ProductData[];
}

export default function ProductsSection({ content, products }: Props) {
  return (
    <section className="py-16 md:py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {(content.title || content.subtitle) && (
          <div className="text-center mb-12">
            {content.subtitle && (
              <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">{content.subtitle}</p>
            )}
            {content.title && (
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">{content.title}</h2>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="group bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative aspect-square bg-gray-50 dark:bg-gray-700 overflow-hidden">
                {product.images?.[0] ? (
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-gray-300">
                    <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                )}
                {product.comparePrice && (
                  <Badge className="absolute top-3 left-3 bg-red-500 text-white">
                    -{Math.round((1 - product.price / product.comparePrice) * 100)}%
                  </Badge>
                )}
              </div>

              {/* Info */}
              <div className="p-4">
                {product.category && (
                  <p className="text-xs text-primary font-medium uppercase tracking-wider mb-1">{product.category}</p>
                )}
                <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary transition-colors mb-2 line-clamp-2">
                  {product.name}
                </h3>
                {content.showPrice && (
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg font-bold text-gray-900 dark:text-white">
                      {formatPrice(product.price)}
                    </span>
                    {product.comparePrice && (
                      <span className="text-sm text-gray-400 line-through">
                        {formatPrice(product.comparePrice)}
                      </span>
                    )}
                  </div>
                )}
                {content.showButton && (
                  <Button size="sm" className="w-full">{content.buttonText || "Acquista"}</Button>
                )}
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link href="/products">Vedi tutti i prodotti</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
