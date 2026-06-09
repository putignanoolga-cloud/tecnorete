import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { AboutContent } from "@/types";
import { cn } from "@/lib/utils";

export default function AboutSection({ content }: { content: AboutContent }) {
  const imgRight = content.imagePosition !== "left";

  return (
    <section className="py-16 md:py-24 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={cn(
          "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center",
          imgRight ? "" : "lg:flex lg:flex-row-reverse"
        )}>
          {/* Text */}
          <div>
            {content.subtitle && (
              <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">{content.subtitle}</p>
            )}
            {content.title && (
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">{content.title}</h2>
            )}
            {content.text && (
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-8 whitespace-pre-line">{content.text}</p>
            )}

            {content.stats && content.stats.length > 0 && (
              <div className="grid grid-cols-3 gap-4 mb-8">
                {content.stats.map((stat, i) => (
                  <div key={i} className="text-center">
                    <p className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</p>
                    <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            )}

            {content.ctaText && content.ctaUrl && (
              <Button asChild>
                <Link href={content.ctaUrl}>{content.ctaText}</Link>
              </Button>
            )}
          </div>

          {/* Image */}
          <div className={cn("relative", imgRight ? "order-last lg:order-last" : "order-last lg:order-first")}>
            {content.image ? (
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                <Image
                  src={content.image}
                  alt={content.imageAlt || content.title}
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="rounded-2xl bg-gradient-to-br from-primary/20 to-purple-500/20 aspect-[4/3] flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-12 h-12 text-primary/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-sm">Aggiungi un&apos;immagine</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
