import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { staticProducts } from "@/lib/static-data";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = staticProducts.find(p => p.slug === slug);
  if (!product) return { title: "Prodotto non trovato" };
  return { title: product.metaTitle || product.name, description: product.metaDesc || product.description };
}

export async function generateStaticParams() {
  return staticProducts.map(p => ({ slug: p.slug }));
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = staticProducts.find(p => p.slug === slug);
  if (!product || !product.published) notFound();

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <nav className="text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-primary">Home</Link>{" / "}
          <Link href="/products" className="hover:text-primary">Prodotti</Link>{" / "}
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-50">
              {product.images[0] ? (
                <Image src={product.images[0]} alt={product.name} fill className="object-cover" priority />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-gray-200">
                  <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
            </div>
          </div>

          <div>
            {product.category && <Badge variant="secondary" className="mb-3">{product.category}</Badge>}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">{product.name}</h1>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl font-bold text-gray-900 dark:text-white">{formatPrice(product.price)}</span>
              {product.comparePrice && (
                <>
                  <span className="text-xl text-gray-400 line-through">{formatPrice(product.comparePrice)}</span>
                  <Badge className="bg-red-500 text-white">
                    -{Math.round((1 - product.price / product.comparePrice) * 100)}% OFF
                  </Badge>
                </>
              )}
            </div>

            {product.description && (
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6 whitespace-pre-line">{product.description}</p>
            )}

            {product.variants.map((variant, i) => (
              <div key={i} className="mb-4">
                <p className="text-sm font-semibold text-gray-700 mb-2">{variant.name}</p>
                <div className="flex flex-wrap gap-2">
                  {variant.options.map((opt, j) => (
                    <button key={j} className="px-4 py-2 border border-gray-200 rounded-lg text-sm hover:border-primary hover:text-primary transition-colors">
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {product.stock !== undefined && (
              <p className={`text-sm mb-4 ${product.stock > 0 ? "text-green-600" : "text-red-600"}`}>
                {product.stock > 0 ? `✓ Disponibile (${product.stock} rimasti)` : "✗ Non disponibile"}
              </p>
            )}

            <div className="flex gap-4 mb-8">
              <Button size="lg" className="flex-1">Aggiungi al carrello</Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/contact">Richiedi info</Link>
              </Button>
            </div>

            {product.specs.length > 0 && (
              <div className="border-t border-gray-100 pt-6">
                <h3 className="font-semibold text-gray-900 mb-4">Specifiche</h3>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
                  {product.specs.map((spec, i) => (
                    <div key={i}>
                      <dt className="text-xs text-gray-500 uppercase">{spec.label}</dt>
                      <dd className="text-sm font-medium text-gray-900">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {product.tags.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {product.tags.map((tag, i) => (
                  <Badge key={i} variant="outline" className="text-xs">{tag}</Badge>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Altri prodotti</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {staticProducts.filter(p => p.id !== product.id && p.published).slice(0, 4).map(p => (
              <Link key={p.id} href={`/products/${p.slug}`} className="group bg-gray-50 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                <div className="aspect-square bg-gray-100 flex items-center justify-center">
                  <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="p-3">
                  <p className="text-sm font-medium text-gray-900 group-hover:text-primary truncate">{p.name}</p>
                  <p className="text-sm font-bold text-gray-700 mt-1">{formatPrice(p.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
