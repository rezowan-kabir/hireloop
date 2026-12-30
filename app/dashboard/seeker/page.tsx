"use client";

import {
  Bell,
  Bookmark,
  Calendar,
  Mail,
  RefreshCw,
  Send,
  Trophy,
} from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { Avatar } from "@/app/components/Avatar";
import { DashboardTopbar } from "@/app/components/DashboardTopbar";
import { Fab } from "@/app/components/Fab";
import { SectionHeader } from "@/app/components/SectionHeader";
import { StatCard } from "@/app/components/StatCard";
import { TopbarIconButton } from "@/app/components/TopbarIconButton";
import { TopbarSearch } from "@/app/components/TopbarSearch";
import { card, dashboardBody, statGrid } from "@/lib/styles";
import type { ActivityItem } from "@/lib/types/dashboard";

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
        <TopbarSearch
          placeholder="Search for opportunities..."
          ariaLabel="Search for opportunities"
          className="max-w-xs"
        />
        <div className="ml-auto flex items-center gap-4">
          <TopbarIconButton label="Messages" icon={Mail} dotClassName="bg-red-500" />
          <TopbarIconButton
            label="Notifications"
            icon={Bell}
            dotClassName="bg-emerald-500"
          />
          <Avatar name={name} src={session?.user?.image} className="size-9" />
        </div>
      </DashboardTopbar>

      <div className={dashboardBody}>
        <section className={statGrid}>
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
          <SectionHeader
            as="h1"
            title="Recent Activity"
            href="/dashboard/seeker/applications"
            linkLabel="View All Activity"
          />
          <ul className="space-y-3">
            {[...activityItems, ...activityItems].map((item, index) => (
              <li
                key={`${item.time}-${index}`}
                className={`flex items-center gap-4 ${card} px-4 py-3.5`}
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
