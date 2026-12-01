"use client";

import Link from "next/link";
import {
  Bell,
  Briefcase,
  Building2,
  Calendar,
  CircleHelp,
  CreditCard,
  Search,
  UserCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/app/components/Avatar";
import { DashboardTopbar } from "@/app/components/DashboardTopbar";
import { StatCard } from "@/app/components/StatCard";
import { cn } from "cn";

type Stat = {
  label: string;
  value: string;
  icon: LucideIcon;
  trend: string;
  trendTone: "up" | "muted";
};

const stats: Stat[] = [
  { label: "Total Users", value: "124,892", icon: Users, trend: "↑12%", trendTone: "up" },
  { label: "Total Recruiters", value: "12,405", icon: UserCheck, trend: "↑8%", trendTone: "up" },
  { label: "Total Companies", value: "4,281", icon: Building2, trend: "–0%", trendTone: "muted" },
  { label: "Jobs Posted", value: "8,920", icon: Briefcase, trend: "↑24%", trendTone: "up" },
  { label: "Platform Revenue", value: "$245,800", icon: CreditCard, trend: "↑18.5%", trendTone: "up" },
];

type Transaction = {
  user: string;
  company: string;
  plan: string;
  id: string;
  amount: string;
  date: string;
  status: "Success" | "Pending" | "Failed";
  gradient: string;
};

const transactions: Transaction[] = [
  {
    user: "marcus.k@techcorp.io",
    company: "TechCorp Inc.",
    plan: "Enterprise Monthly",
    id: "#TXN-962341",
    amount: "$1,299.00",
    date: "Oct 24, 2023, 14:20",
    status: "Success",
    gradient: "from-sky-500 to-blue-600",
  },
  {
    user: "sarah.l@creativestudio.com",
    company: "Creative Studio",
    plan: "Professional Annual",
    id: "#TXN-882103",
    amount: "$499.00",
    date: "Oct 24, 2023, 11:05",
    status: "Success",
    gradient: "from-rose-500 to-orange-500",
  },
  {
    user: "j.doe@freelance.org",
    company: "Independent",
    plan: "Starter Monthly",
    id: "#TXN-774129",
    amount: "$49.00",
    date: "Oct 23, 2023, 16:45",
    status: "Pending",
    gradient: "from-amber-400 to-orange-500",
  },
  {
    user: "admin@retailglobal.net",
    company: "Retail Global",
    plan: "Enterprise Monthly",
    id: "#TXN-552814",
    amount: "$1,299.00",
    date: "Oct 23, 2023, 09:12",
    status: "Failed",
    gradient: "from-emerald-500 to-teal-600",
  },
];

const statusStyles: Record<
  Transaction["status"],
  { text: string; dot: string }
> = {
  Success: { text: "text-emerald-400", dot: "bg-emerald-400" },
  Pending: { text: "text-amber-400", dot: "bg-amber-400" },
  Failed: { text: "text-red-400", dot: "bg-red-400" },
};

const tableHeader =
  "px-6 py-3 text-left text-xs font-medium tracking-wider text-zinc-500 uppercase";

export default function AdminDashboardPage() {
  return (
    <>
      <DashboardTopbar>
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
          <Input
            type="search"
            placeholder="Global search..."
            aria-label="Global search"
            className="h-10 border-white/10 bg-[#141416] pl-9 text-sm text-white placeholder:text-zinc-500 focus-visible:border-white/20 focus-visible:ring-white/10"
          />
        </div>
        <div className="ml-auto flex items-center gap-4">
          <button
            type="button"
            aria-label="Notifications"
            className="relative text-zinc-400 transition-colors hover:text-white"
          >
            <Bell className="size-5" />
            <span className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-red-500" />
          </button>
          <button
            type="button"
            aria-label="Help"
            className="text-zinc-400 transition-colors hover:text-white"
          >
            <CircleHelp className="size-5" />
          </button>
        </div>
      </DashboardTopbar>

      <div className="flex-1 space-y-6 px-6 py-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-white">
              Dashboard Overview
            </h1>
            <p className="mt-1 text-sm text-zinc-500">
              Real-time platform performance and growth metrics.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="flex h-9 items-center gap-2 rounded-lg border border-white/10 bg-[#141416] px-3 text-sm text-zinc-300 transition-colors hover:bg-[#1a1a1d]"
            >
              <Calendar className="size-4" />
              Last 30 Days
            </button>
            <button
              type="button"
              className="h-9 rounded-lg bg-white px-4 text-sm font-medium text-black transition-colors hover:bg-white/90"
            >
              Export Report
            </button>
          </div>
        </div>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {stats.map((stat) => (
            <StatCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              icon={stat.icon}
              trend={stat.trend}
              trendTone={stat.trendTone}
            />
          ))}
        </section>

        <section className="overflow-hidden rounded-xl border border-white/10 bg-[#121214]">
          <div className="flex items-center justify-between px-6 py-5">
            <h2 className="text-lg font-semibold text-white">
              Recent Subscription Transactions
            </h2>
            <Link
              href="/dashboard/admin/payments"
              className="text-sm text-zinc-400 transition-colors hover:text-white"
            >
              View All Activity
            </Link>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-y border-white/10 bg-[#141416]">
                <th className={tableHeader}>User/Recruiter</th>
                <th className={tableHeader}>Plan Type</th>
                <th className={tableHeader}>Transaction ID</th>
                <th className={tableHeader}>Amount</th>
                <th className={tableHeader}>Date</th>
                <th className={tableHeader}>Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {transactions.map((txn) => {
                const status = statusStyles[txn.status];
                return (
                  <tr key={txn.id}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar
                          name={txn.user}
                          className={cn("size-8", txn.gradient)}
                        />
                        <div className="min-w-0">
                          <p className="truncate font-medium text-white">
                            {txn.user}
                          </p>
                          <p className="truncate text-xs text-zinc-500">
                            {txn.company}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center rounded-md border border-white/10 bg-[#1f1f22] px-2.5 py-1 text-xs text-zinc-300">
                        {txn.plan}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-zinc-500">
                      {txn.id}
                    </td>
                    <td className="px-6 py-4 text-white">{txn.amount}</td>
                    <td className="px-6 py-4 text-zinc-400">{txn.date}</td>
                    <td className="px-6 py-4">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 text-xs font-medium",
                          status.text,
                        )}
                      >
                        <span
                          className={cn("size-1.5 rounded-full", status.dot)}
                        />
                        {txn.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      </div>
    </>
  );
}
