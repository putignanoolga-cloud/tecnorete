import { db } from "@/lib/db";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";

async function getSiteSettings() {
  try {
    const settings = await db.site.findMany();
    const result: Record<string, any> = {};
    for (const s of settings) result[s.key] = s.value;
    return result;
  } catch {
    return {};
  }
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();
  const general = settings.general || {};
  const theme = settings.theme || {};
  const footer = settings.footer || {};
  const social = settings.social || [];
  const contact = settings.contact || {};

  return (
    <>
      <style>{`
        :root {
          --primary: ${hexToHsl(theme.primaryColor || "#6366f1")};
          --font-sans: "${theme.fontBody || "Inter"}", system-ui, sans-serif;
          --font-heading: "${theme.fontHeading || "Inter"}", system-ui, sans-serif;
        }
      `}</style>
      <Header
        siteName={general.name || "CMS Website"}
        logo={general.logo}
        headerStyle={theme.headerStyle || "solid"}
        primaryColor={theme.primaryColor}
      />
      <main className="pt-16">{children}</main>
      <Footer
        siteName={general.name || "CMS Website"}
        logo={general.logo}
        description={footer.description}
        copyright={footer.copyright}
        columns={footer.columns || []}
        socialLinks={social}
        contactInfo={contact}
        primaryColor={theme.primaryColor}
      />
    </>
  );
}

function hexToHsl(hex: string): string {
  hex = hex.replace("#", "");
  const r = parseInt(hex.substring(0, 2), 16) / 255;
  const g = parseInt(hex.substring(2, 4), 16) / 255;
  const b = parseInt(hex.substring(4, 6), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}
