"use client";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import type { HeroContent } from "@/types";
import { cn } from "@/lib/utils";

export default function HeroSection({ content }: { content: HeroContent }) {
  const align = content.align || "center";

  const alignClass = {
    left: "items-start text-left",
    center: "items-center text-center",
    right: "items-end text-right",
  }[align];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      {content.backgroundType === "image" && content.backgroundUrl ? (
        <Image
          src={content.backgroundUrl}
          alt="Hero background"
          fill
          className="object-cover"
          priority
        />
      ) : content.backgroundType === "video" && content.backgroundUrl ? (
        <video
          src={content.backgroundUrl}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500" />
      )}

      {/* Overlay */}
      {content.overlay && (
        <div
          className="absolute inset-0 bg-black"
          style={{ opacity: content.overlayOpacity || 0.5 }}
        />
      )}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
        <div className={cn("flex flex-col gap-6 max-w-3xl", alignClass, align === "center" && "mx-auto")}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            {content.title}
          </h1>
          {content.subtitle && (
            <p className="text-lg md:text-xl text-white/80 max-w-2xl">
              {content.subtitle}
            </p>
          )}
          <div className={cn("flex flex-wrap gap-4", align === "center" && "justify-center")}>
            {content.ctaText && content.ctaUrl && (
              <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100 font-semibold" asChild>
                <Link href={content.ctaUrl}>{content.ctaText}</Link>
              </Button>
            )}
            {content.ctaSecondaryText && content.ctaSecondaryUrl && (
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
                <Link href={content.ctaSecondaryUrl}>{content.ctaSecondaryText}</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
