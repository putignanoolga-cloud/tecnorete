import {
  Zap, Shield, Palette, Smartphone, BarChart, Globe, Star, Heart,
  Check, ArrowRight, Package, Users, Clock, Award, Target, Layers,
  Code, Cpu, Database, Lock, Truck, Phone
} from "lucide-react";
import type { FeaturesContent } from "@/types";

const iconMap: Record<string, React.ElementType> = {
  Zap, Shield, Palette, Smartphone, BarChart, Globe, Star, Heart,
  Check, ArrowRight, Package, Users, Clock, Award, Target, Layers,
  Code, Cpu, Database, Lock, Truck, Phone,
};

export default function FeaturesSection({ content }: { content: FeaturesContent }) {
  const cols = content.columns || 3;
  const gridClass = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  }[cols];

  return (
    <section className="py-16 md:py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {(content.title || content.subtitle) && (
          <div className="text-center mb-12 md:mb-16">
            {content.subtitle && (
              <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">{content.subtitle}</p>
            )}
            {content.title && (
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">{content.title}</h2>
            )}
          </div>
        )}

        <div className={`grid ${gridClass} gap-6 md:gap-8`}>
          {content.items?.map((item, i) => {
            const Icon = iconMap[item.icon] || Star;
            return (
              <div key={i} className="group p-6 rounded-2xl border border-gray-100 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: (item.color || "#6366f1") + "20" }}
                >
                  <Icon className="h-6 w-6" style={{ color: item.color || "#6366f1" }} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
