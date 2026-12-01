"use client";

import type { ReactNode } from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { cn } from "cn";

type DashboardTopbarProps = {
  children?: ReactNode;
  className?: string;
};

/** Top bar of the dashboard panel. The sidebar toggle only shows on mobile —
 *  desktop matches the design, where the sidebar is always visible. */
export function DashboardTopbar({ children, className }: DashboardTopbarProps) {
  return (
    <header
      className={cn(
        "flex h-16 shrink-0 items-center gap-4 border-b border-white/10 px-6",
        className,
      )}
    >
      <SidebarTrigger className="text-zinc-400 hover:bg-white/10 hover:text-white md:hidden" />
      {children}
    </header>
  );
}
