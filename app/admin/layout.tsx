import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Sidebar from "@/components/admin/Sidebar";
import { SessionProvider } from "next-auth/react";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session) redirect("/admin/login");

  return (
    <SessionProvider>
      <div className="flex h-screen bg-gray-50 overflow-hidden">
        <Sidebar userName={session.user?.name || session.user?.email || ""} userRole={(session.user as any)?.role} />
        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </div>
    </SessionProvider>
  );
}
