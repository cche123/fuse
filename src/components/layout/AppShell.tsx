"use client";

import { usePathname } from "next/navigation";
import { FuseAssist } from "./FuseAssist";
import { Sidebar } from "./Sidebar";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main key={pathname} className="page-enter ml-64 min-h-screen">
        {children}
      </main>
      <FuseAssist />
    </div>
  );
}
