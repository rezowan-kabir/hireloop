"use client";

import {
  Bell,
  Briefcase,
  Building2,
  Calendar,
  CircleHelp,
  CreditCard,
  UserCheck,
  Users,
} from "lucide-react";
import { Avatar } from "@/app/components/Avatar";
import { DashboardTopbar } from "@/app/components/DashboardTopbar";
import { SectionHeader } from "@/app/components/SectionHeader";
import { StatCard } from "@/app/components/StatCard";
import { TopbarIconButton } from "@/app/components/TopbarIconButton";
import { TopbarSearch } from "@/app/components/TopbarSearch";
import { cn } from "cn";
import {
  card,
  dashboardBody,
  tableCell,
  tableHeader,
  tableRow,
  tag,
} from "@/lib/styles";
import type { StatItem, Transaction } from "@/lib/types/dashboard";

const stats: StatItem[] = [
  { label: "Total Users", value: "124,892", icon: Users, trend: "↑12%", trendTone: "up" },
  { label: "Total Recruiters", value: "12,405", icon: UserCheck, trend: "↑8%", trendTone: "up" },
  { label: "Total Companies", value: "4,281", icon: Building2, trend: "–0%", trendTone: "muted" },
  { label: "Jobs Posted", value: "8,920", icon: Briefcase, trend: "↑24%", trendTone: "up" },
  { label: "Platform Revenue", value: "$245,800", icon: CreditCard, trend: "↑18.5%", trendTone: "up" },
];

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

export default function AdminDashboardPage() {
  return (
    <>
      <DashboardTopbar>
        <TopbarSearch
          placeholder="Global search..."
          ariaLabel="Global search"
          className="max-w-sm"
        />
        <div className="ml-auto flex items-center gap-4">
          <TopbarIconButton
            label="Notifications"
            icon={Bell}
            dotClassName="bg-red-500"
          />
          <TopbarIconButton label="Help" icon={CircleHelp} />
        </div>
      </DashboardTopbar>

      <div className={dashboardBody}>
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

        <section className={`${card} overflow-hidden`}>
          <SectionHeader
            title="Recent Subscription Transactions"
            href="/dashboard/admin/payments"
            linkLabel="View All Activity"
            titleClassName="text-lg"
            className="px-6 py-5"
          />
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
                  <tr key={txn.id} className={tableRow}>
                    <td className={tableCell}>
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
                    <td className={tableCell}>
                      <span
                        className={cn(
                          tag,
                          "border border-white/10 bg-[#1f1f22] text-zinc-300",
                        )}
                      >
                        {txn.plan}
                      </span>
                    </td>
                    <td className={`${tableCell} font-mono text-xs text-zinc-500`}>
                      {txn.id}
                    </td>
                    <td className={`${tableCell} text-white`}>{txn.amount}</td>
                    <td className={`${tableCell} text-zinc-400`}>{txn.date}</td>
                    <td className={tableCell}>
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
