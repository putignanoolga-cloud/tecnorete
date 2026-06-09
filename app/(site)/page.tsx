import { homepageSections, staticProducts } from "@/lib/static-data";
import SectionRenderer from "@/components/site/sections/SectionRenderer";

export default function HomePage() {
  return (
    <>
      {homepageSections.map((section) => (
        <SectionRenderer
          key={section.id}
          section={section}
          products={staticProducts.filter(p => p.featured)}
        />
      ))}
    </>
  );
}
