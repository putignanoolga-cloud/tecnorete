import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Twitter, Linkedin, Youtube, Mail, Phone, MapPin } from "lucide-react";

interface FooterProps {
  siteName: string;
  logo?: string;
  description?: string;
  copyright?: string;
  columns?: { title: string; links: { label: string; url: string }[] }[];
  socialLinks?: { platform: string; url: string; icon: string }[];
  contactInfo?: { email?: string; phone?: string; address?: string };
  primaryColor?: string;
}

const iconMap: Record<string, React.ElementType> = {
  facebook: Facebook,
  instagram: Instagram,
  twitter: Twitter,
  linkedin: Linkedin,
  youtube: Youtube,
};

export default function Footer({
  siteName,
  logo,
  description,
  copyright,
  columns = [],
  socialLinks = [],
  contactInfo,
  primaryColor,
}: FooterProps) {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              {logo ? (
                <Image src={logo} alt={siteName} width={120} height={40} className="h-10 w-auto brightness-0 invert" />
              ) : (
                <span className="text-xl font-bold text-white" style={{ color: primaryColor || "#6366f1" }}>
                  {siteName}
                </span>
              )}
            </Link>
            {description && <p className="text-sm text-gray-400 leading-relaxed mb-4">{description}</p>}
            {contactInfo && (
              <div className="space-y-2 text-sm">
                {contactInfo.email && (
                  <a href={`mailto:${contactInfo.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
                    <Mail className="h-4 w-4" /> {contactInfo.email}
                  </a>
                )}
                {contactInfo.phone && (
                  <a href={`tel:${contactInfo.phone}`} className="flex items-center gap-2 hover:text-white transition-colors">
                    <Phone className="h-4 w-4" /> {contactInfo.phone}
                  </a>
                )}
                {contactInfo.address && (
                  <p className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 mt-0.5 shrink-0" /> {contactInfo.address}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Columns */}
          {columns.map((col, i) => (
            <div key={i}>
              <h3 className="text-white font-semibold mb-4">{col.title}</h3>
              <ul className="space-y-2">
                {col.links.map((link, j) => (
                  <li key={j}>
                    <Link href={link.url} className="text-sm text-gray-400 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            {copyright || `© ${new Date().getFullYear()} ${siteName}. Tutti i diritti riservati.`}
          </p>
          {socialLinks.filter((s) => s.url).length > 0 && (
            <div className="flex items-center gap-3">
              {socialLinks.filter((s) => s.url).map((social, i) => {
                const Icon = iconMap[social.icon.toLowerCase()] || Mail;
                return (
                  <a
                    key={i}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white transition-colors"
                    aria-label={social.platform}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
