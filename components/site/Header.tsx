"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HeaderProps {
  siteName: string;
  logo?: string;
  headerStyle?: "transparent" | "solid" | "blur";
  primaryColor?: string;
}

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Prodotti", href: "/products" },
  { label: "Chi siamo", href: "/about" },
  { label: "Contatti", href: "/contact" },
];

export default function Header({ siteName, logo, headerStyle = "solid", primaryColor }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const isTransparent = headerStyle === "transparent" && !scrolled;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isTransparent
          ? "bg-transparent"
          : headerStyle === "blur"
          ? "bg-white/80 backdrop-blur-md border-b border-white/20 shadow-sm"
          : "bg-white border-b border-gray-100 shadow-sm"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            {logo ? (
              <Image src={logo} alt={siteName} width={120} height={40} className="h-10 w-auto object-contain" />
            ) : (
              <span style={{ color: primaryColor || "#6366f1" }}>{siteName}</span>
            )}
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  isTransparent ? "text-white" : "text-gray-700"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Button size="sm" asChild>
              <Link href="/contact">Contattaci</Link>
            </Button>
          </nav>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <nav className="flex flex-col px-4 py-4 gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-700 hover:text-primary py-2"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button size="sm" asChild>
              <Link href="/contact" onClick={() => setOpen(false)}>Contattaci</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
