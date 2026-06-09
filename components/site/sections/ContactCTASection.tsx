import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import type { ContactCTAContent } from "@/types";

export default function ContactCTASection({ content }: { content: ContactCTAContent }) {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      {/* Background */}
      {content.backgroundType === "image" && content.backgroundImage ? (
        <Image src={content.backgroundImage} alt="" fill className="object-cover" />
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background:
              content.backgroundType === "gradient"
                ? "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)"
                : content.backgroundColor || "#6366f1",
          }}
        />
      )}
      <div className="absolute inset-0 bg-black/20" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {content.title && (
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">{content.title}</h2>
        )}
        {content.subtitle && (
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">{content.subtitle}</p>
        )}
        {content.ctaText && content.ctaUrl && (
          <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100 font-semibold" asChild>
            <Link href={content.ctaUrl}>{content.ctaText}</Link>
          </Button>
        )}
      </div>
    </section>
  );
}
