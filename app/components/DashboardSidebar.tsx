"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { signOut, useSession } from "@/lib/auth-client";
import type { Role } from "@/lib/roles";
import { cn } from "cn";
import {
  Bookmark,
  Briefcase,
  Building2,
  CreditCard,
  FileText,
  Inbox,
  LayoutDashboard,
  LogOut,
  Settings,
  Users,
  Wallet,
} from "lucide-react";
import logo from "@/app/images/logo.png";
import { Avatar } from "./Avatar";

type MenuItem = {
  id: string;
  name: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
};

/** Sidebar nav per role — mirrors the HL 2.0/Sidebar variants in Figma. */
const menuItemByRole: Record<Role, MenuItem[]> = {
  seeker: [
    { id: "dashboard", name: "Dashboard", url: "/dashboard/seeker", icon: LayoutDashboard },
    { id: "jobs", name: "Jobs", url: "/dashboard/seeker/jobs", icon: Briefcase },
    { id: "saved-jobs", name: "Saved Jobs", url: "/dashboard/seeker/saved-jobs", icon: Bookmark },
    { id: "applications", name: "Applications", url: "/dashboard/seeker/applications", icon: FileText },
    { id: "billing", name: "Billing", url: "/dashboard/seeker/billing", icon: CreditCard },
    { id: "settings", name: "Settings", url: "/dashboard/seeker/settings", icon: Settings },
  ],
  recruiter: [
    { id: "dashboard", name: "Dashboard", url: "/dashboard/recruiter", icon: LayoutDashboard },
    { id: "my-company", name: "My Company", url: "/dashboard/recruiter/my-company", icon: Building2 },
    { id: "manage-jobs", name: "Manage Jobs", url: "/dashboard/recruiter/jobs", icon: Briefcase },
    { id: "add-job", name: "Add Job", url: "/dashboard/recruiter/jobs/new", icon: Briefcase },
    { id: "applications", name: "Applications", url: "/dashboard/recruiter/applications", icon: Inbox },
    { id: "settings", name: "Settings", url: "/dashboard/recruiter/settings", icon: Settings },
  ],
  admin: [
    { id: "dashboard", name: "Dashboard", url: "/dashboard/admin", icon: LayoutDashboard },
    { id: "users", name: "Users", url: "/dashboard/admin/users", icon: Users },
    { id: "companies", name: "Companies", url: "/dashboard/admin/companies", icon: Building2 },
    { id: "jobs", name: "Jobs", url: "/dashboard/admin/jobs", icon: Briefcase },
    { id: "payments", name: "Payments", url: "/dashboard/admin/payments", icon: Wallet },
    { id: "settings", name: "Settings", url: "/dashboard/admin/settings", icon: Settings },
  ],
};

/** Identity card / header / footer chrome per role, from the Figma sidebar
 *  variants (Role=Seeker / Recruiter / Admin). Names fall back to the design
 *  copy until the session loads. */
const chromeByRole: Record<
  Role,
  {
    fallbackName: string;
    subtitle: string;
    badge?: string;
    /** Small line under the logo (admin only in the design). */
    headerNote?: string;
    footer: "cta" | "user";
    /** Destination of the footer CTA (placeholder route until it exists). */
    ctaHref?: string;
  }
> = {
  seeker: {
    fallbackName: "Seeker Portal",
    subtitle: "Professional Tier",
    footer: "cta",
    ctaHref: "/dashboard/seeker/resume",
  },
  recruiter: {
    fallbackName: "Alex Sterling",
    subtitle: "Recruiter",
    badge: "Premium account",
    footer: "cta",
    ctaHref: "/dashboard/recruiter/resume",
  },
  admin: {
    fallbackName: "Alex Rivera",
    subtitle: "Super Admin",
    headerNote: "Admin Console",
    footer: "user",
  },
};

export function DashboardSidebar() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const router = useRouter();

  const role = (session?.user?.role || "seeker") as Role;
  const chrome = chromeByRole[role];
  const name = session?.user?.name || chrome.fallbackName;
  const image = session?.user?.image;

  // Deepest matching item wins so a subpage doesn't also light up "Dashboard".
  const activeUrl = menuItemByRole[role]
    .filter(
      (item) => pathname === item.url || pathname.startsWith(`${item.url}/`),
    )
    .sort((a, b) => b.url.length - a.url.length)[0]?.url;

  async function handleLogout() {
    const { error } = await signOut();
    if (error) {
      console.error("Sign out failed:", error.message);
      return;
    }
    router.push("/sign-in");
  }

  return (
    <Sidebar>
      <SidebarHeader className="gap-3 px-3 pt-4 pb-1">
        <Image
          src={logo}
          alt="HireLoop"
          className="h-6 w-auto"
          priority
        />
        {chrome.headerNote ? (
          <p className="text-[11px] text-zinc-500">{chrome.headerNote}</p>
        ) : (
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#141416] p-3">
            <Avatar name={name} src={image} className="size-9" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">
                {name}
              </p>
              <p className="truncate text-xs text-zinc-500">
                {chrome.subtitle}
              </p>
              {chrome.badge ? (
                <span className="mt-1.5 inline-block rounded-full bg-violet-500/15 px-2 py-0.5 text-[10px] font-semibold text-violet-300">
                  {chrome.badge}
                </span>
              ) : null}
            </div>
          </div>
        )}
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {menuItemByRole[role].map((item) => {
              const isActive = item.url === activeUrl;
              return (
                <SidebarMenuItem key={item.id}>
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute -left-2 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-r-full bg-white"
                    />
                  ) : null}
                  <SidebarMenuButton
                    render={<Link href={item.url} />}
                    isActive={isActive}
                    className={cn(
                      "h-9 rounded-lg px-3 text-[13px] font-medium",
                      isActive
                        ? "bg-[#1f1f22] text-white"
                        : "text-zinc-400 hover:text-white",
                    )}
                  >
                    <item.icon />
                    <span>{item.name}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="gap-1 px-3 pb-4">
        {chrome.footer === "cta" ? (
          <Link
            href={chrome.ctaHref ?? "#"}
            className="flex h-10 w-full items-center justify-center rounded-lg bg-white text-sm font-semibold text-black transition-colors hover:bg-white/90"
          >
            Post Resume
          </Link>
        ) : (
          <div className="mb-1 flex items-center gap-3 rounded-xl border border-white/10 bg-[#141416] p-3">
            <Avatar name={name} src={image} className="size-9" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">
                {name}
              </p>
              <p className="truncate text-xs text-zinc-500">
                {chrome.subtitle}
              </p>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={handleLogout}
          className="flex h-9 w-full items-center gap-2 rounded-lg px-3 text-[13px] text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
        >
          <LogOut className="size-4" />
          Logout
        </button>
      </SidebarFooter>
    </Sidebar>
  );
}
