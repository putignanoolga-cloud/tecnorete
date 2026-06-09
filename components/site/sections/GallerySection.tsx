"use client";
import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import type { GalleryContent } from "@/types";

export default function GallerySection({ content }: { content: GalleryContent }) {
  const [lightbox, setLightbox] = useState<string | null>(null);
  const cols = content.columns || 3;
  const gridClass = { 2: "grid-cols-2", 3: "grid-cols-2 md:grid-cols-3", 4: "grid-cols-2 md:grid-cols-4" }[cols];

  if (!content.items || content.items.length === 0) {
    return (
      <section className="py-16 md:py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {content.title && <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{content.title}</h2>}
          <p className="text-gray-400">Nessun elemento nella galleria</p>
        </div>
      </section>
    );
  }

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

        <div className={`grid ${gridClass} gap-3 md:gap-4`}>
          {content.items.map((item, i) => (
            <div
              key={i}
              className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
              onClick={() => content.lightbox && setLightbox(item.url)}
            >
              <Image
                src={item.url}
                alt={item.alt || `Gallery ${i + 1}`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 text-white p-2 hover:bg-white/10 rounded-full"
            onClick={() => setLightbox(null)}
          >
            <X className="h-6 w-6" />
          </button>
          <div className="relative max-w-4xl max-h-[90vh] w-full h-full">
            <Image src={lightbox} alt="Gallery" fill className="object-contain" />
          </div>
        </div>
      )}
    </section>
  );
}
