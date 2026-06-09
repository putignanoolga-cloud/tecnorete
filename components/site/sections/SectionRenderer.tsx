import type { SectionData, ProductData } from "@/types";
import HeroSection from "./HeroSection";
import FeaturesSection from "./FeaturesSection";
import AboutSection from "./AboutSection";
import ProductsSection from "./ProductsSection";
import TestimonialsSection from "./TestimonialsSection";
import GallerySection from "./GallerySection";
import ContactCTASection from "./ContactCTASection";

interface Props {
  section: SectionData;
  products?: ProductData[];
}

export default function SectionRenderer({ section, products = [] }: Props) {
  if (!section.visible) return null;

  const c = section.content as any;

  switch (section.type) {
    case "hero":
      return <HeroSection content={c} />;
    case "features":
      return <FeaturesSection content={c} />;
    case "about":
      return <AboutSection content={c} />;
    case "products":
      return <ProductsSection content={c} products={products} />;
    case "testimonials":
      return <TestimonialsSection content={c} />;
    case "gallery":
      return <GallerySection content={c} />;
    case "contact_cta":
      return <ContactCTASection content={c} />;
    case "text":
      return (
        <section className="py-16 bg-white dark:bg-gray-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" style={{ textAlign: c.align || "left" }}>
            {c.title && <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{c.title}</h2>}
            {c.body && <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: c.body }} />}
          </div>
        </section>
      );
    default:
      return null;
  }
}
