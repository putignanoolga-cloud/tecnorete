"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard, FileText, Package, Image, Palette, Search,
  Users, MessageSquare, Globe, LogOut, ChevronLeft, Menu,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/admin/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/pages", icon: FileText, label: "Pagine" },
  { href: "/admin/products", icon: Package, label: "Prodotti" },
  { href: "/admin/media", icon: Image, label: "Media" },
  { href: "/admin/theme", icon: Palette, label: "Tema" },
  { href: "/admin/seo", icon: Search, label: "SEO" },
  { href: "/admin/users", icon: Users, label: "Utenti" },
  { href: "/admin/submissions", icon: MessageSquare, label: "Messaggi" },
];

interface SidebarProps {
  userName?: string;
  userRole?: string;
}

export default function Sidebar({ userName, userRole }: SidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={cn(
      "flex flex-col h-full bg-gray-900 text-white transition-all duration-300",
      collapsed ? "w-16" : "w-64"
    )}>
      {/* Logo */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-gray-800">
        {!collapsed && (
          <Link href="/admin/dashboard" className="font-bold text-lg flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold">C</div>
            CMS Admin
          </Link>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn("p-1.5 rounded-lg hover:bg-gray-800 transition-colors", collapsed && "mx-auto")}
        >
          {collapsed ? <Menu className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                active
                  ? "bg-indigo-600 text-white"
                  : "text-gray-400 hover:bg-gray-800 hover:text-white",
                collapsed && "justify-center"
              )}
              title={collapsed ? item.label : undefined}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-gray-800 p-3 space-y-2">
        <Link
          href="/"
          target="_blank"
          className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-lg text-xs text-gray-400 hover:bg-gray-800 hover:text-white transition-colors",
            collapsed && "justify-center"
          )}
          title={collapsed ? "Vedi sito" : undefined}
        >
          <Globe className="h-4 w-4 shrink-0" />
          {!collapsed && "Vedi sito"}
        </Link>

        {!collapsed && userName && (
          <div className="px-3 py-2">
            <p className="text-xs text-gray-400 truncate">{userName}</p>
            <p className="text-xs text-gray-600">{userRole}</p>
          </div>
        )}

        <button
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-lg text-xs text-gray-400 hover:bg-red-900/40 hover:text-red-400 transition-colors w-full",
            collapsed && "justify-center"
          )}
          title={collapsed ? "Esci" : undefined}
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!collapsed && "Esci"}
        </button>
      </div>
    </aside>
  );
}
