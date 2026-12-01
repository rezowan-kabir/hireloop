"use client";

import Link from "next/link";
import {
  Bell,
  Bookmark,
  Calendar,
  Mail,
  RefreshCw,
  Search,
  Send,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { useSession } from "@/lib/auth-client";
import { Avatar } from "@/app/components/Avatar";
import { DashboardTopbar } from "@/app/components/DashboardTopbar";
import { Fab } from "@/app/components/Fab";
import { StatCard } from "@/app/components/StatCard";

type ActivityItem = {
  icon: LucideIcon;
  tone: string;
  text: string;
  highlight?: string;
  time: string;
};

const activityItems: ActivityItem[] = [
  {
    icon: RefreshCw,
    tone: "text-zinc-200",
    text: "Application for Senior Product Designer at TechFlow updated to",
    highlight: "'Under Review'",
    time: "2 hours ago",
  },
  {
    icon: Bell,
    tone: "text-emerald-400",
    text: "New Job Alert: Lead Frontend Engineer at FinGrid matches your profile.",
    time: "5 hours ago",
  },
  {
    icon: Mail,
    tone: "text-zinc-200",
    text: "You have a new message from Sarah Jenkins (Hiring Manager at CloudOps).",
    time: "1 day ago",
  },
];

export default function SeekerDashboardPage() {
  const { data: session } = useSession();
  const name = session?.user?.name || "Seeker Portal";

  return (
    <>
      <DashboardTopbar>
        <div className="relative w-full max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
          <Input
            type="search"
            placeholder="Search for opportunities..."
            aria-label="Search for opportunities"
            className="h-10 border-white/10 bg-[#141416] pl-9 text-sm text-white placeholder:text-zinc-500 focus-visible:border-white/20 focus-visible:ring-white/10"
          />
        </div>
        <div className="ml-auto flex items-center gap-4">
          <button
            type="button"
            aria-label="Messages"
            className="relative text-zinc-400 transition-colors hover:text-white"
          >
            <Mail className="size-5" />
            <span className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-red-500" />
          </button>
          <button
            type="button"
            aria-label="Notifications"
            className="relative text-zinc-400 transition-colors hover:text-white"
          >
            <Bell className="size-5" />
            <span className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-emerald-500" />
          </button>
          <Avatar name={name} src={session?.user?.image} className="size-9" />
        </div>
      </DashboardTopbar>

      <div className="flex-1 space-y-6 px-6 py-6">
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            layout="inline"
            label="Saved Jobs"
            value="12"
            icon={Bookmark}
          />
          <StatCard
            layout="inline"
            label="Applications Submitted"
            value="24"
            icon={Send}
          />
          <StatCard
            layout="inline"
            label="Interviews Scheduled"
            value="3"
            icon={Calendar}
            iconClassName="text-amber-400"
          />
          <StatCard
            layout="inline"
            label="Offers Received"
            value="1"
            icon={Trophy}
            iconClassName="text-emerald-400"
          />
        </section>

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold text-white">
              Recent Activity
            </h1>
            <Link
              href="/dashboard/seeker/applications"
              className="text-sm text-zinc-400 transition-colors hover:text-white"
            >
              View All Activity
            </Link>
          </div>
          <ul className="space-y-3">
            {[...activityItems, ...activityItems].map((item, index) => (
              <li
                key={`${item.time}-${index}`}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#121214] px-4 py-3.5"
              >
                <span
                  className={`flex size-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#1a1a1d] ${item.tone}`}
                >
                  <item.icon className="size-4" />
                </span>
                <p className="min-w-0 flex-1 text-sm text-zinc-300">
                  {item.text}{" "}
                  {item.highlight ? (
                    <span className="font-medium text-amber-400">
                      {item.highlight}
                    </span>
                  ) : null}
                </p>
                <span className="shrink-0 text-xs text-zinc-500">
                  {item.time}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <Fab href="/dashboard/seeker/jobs" />
    </>
  );
}
