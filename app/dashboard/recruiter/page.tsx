"use client";

import {
  CircleCheckBig,
  FileText,
  Users,
  Zap,
} from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { Avatar } from "@/app/components/Avatar";
import { DashboardTopbar } from "@/app/components/DashboardTopbar";
import { Fab } from "@/app/components/Fab";
import { SectionHeader } from "@/app/components/SectionHeader";
import { StatCard } from "@/app/components/StatCard";
import { cn } from "cn";
import {
  dashboardBody,
  panel,
  statGrid,
  tableCell,
  tableHeader,
  tableRow,
  tag,
} from "@/lib/styles";
import type { Candidate, StatItem } from "@/lib/types/dashboard";

const stats: StatItem[] = [
  { label: "Total Job Posts", value: "48", icon: FileText },
  { label: "Total Applicants", value: "1,284", icon: Users },
  { label: "Active Jobs", value: "18", icon: Zap },
  { label: "Jobs Closed", value: "32", icon: CircleCheckBig },
];

const candidates: Candidate[] = [
  {
    name: "Julianne Moore",
    role: "Senior Product Designer",
    date: "Oct 24, 2023",
    experience: "6 years",
    status: "Interviewing",
    gradient: "from-sky-500 to-blue-600",
  },
  {
    name: "Robert Downey",
    role: "Backend Engineer",
    date: "Oct 23, 2023",
    experience: "4 years",
    status: "New",
    gradient: "from-rose-500 to-orange-500",
  },
  {
    name: "Emma Stone",
    role: "Marketing Lead",
    date: "Oct 22, 2023",
    experience: "8 years",
    status: "Reviewing",
    gradient: "from-amber-400 to-orange-500",
  },
  {
    name: "Chris Pratt",
    role: "Product Manager",
    date: "Oct 21, 2023",
    experience: "5 years",
    status: "Rejected",
    gradient: "from-emerald-500 to-teal-600",
  },
];

const statusStyles: Record<Candidate["status"], string> = {
  Interviewing: "bg-indigo-600 text-white",
  New: "bg-blue-600 text-white",
  Reviewing: "bg-yellow-900/70 text-yellow-300",
  Rejected: "bg-red-900/70 text-red-300",
};

export default function RecruiterDashboardPage() {
  const { data: session } = useSession();
  const name = session?.user?.name || "Alex Sterling";

  return (
    <>
      {/* The recruiter frame has an empty top bar. */}
      <DashboardTopbar />

      <div className={dashboardBody}>
        <h1 className="text-2xl font-semibold text-white">
          Welcome back, {name}
        </h1>

        <section className={statGrid}>
          {stats.map((stat) => (
            <StatCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              icon={stat.icon}
            />
          ))}
        </section>

        <section className="space-y-3">
          <SectionHeader
            title="Recent Applications"
            href="/dashboard/recruiter/applications"
            linkLabel="View all"
          />

          <div className={`overflow-hidden ${panel}`}>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-[#141416]">
                  <th className={tableHeader}>Candidate Name</th>
                  <th className={tableHeader}>Role</th>
                  <th className={tableHeader}>Date Applied</th>
                  <th className={tableHeader}>Experience</th>
                  <th className={tableHeader}>Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {candidates.map((candidate) => (
                  <tr key={candidate.name} className={tableRow}>
                    <td className={tableCell}>
                      <div className="flex items-center gap-3">
                        <Avatar
                          name={candidate.name}
                          className={cn("size-8", candidate.gradient)}
                        />
                        <span className="font-medium text-white">
                          {candidate.name}
                        </span>
                      </div>
                    </td>
                    <td className={`${tableCell} text-zinc-400`}>
                      {candidate.role}
                    </td>
                    <td className={`${tableCell} text-zinc-400`}>
                      {candidate.date}
                    </td>
                    <td className={`${tableCell} text-zinc-400`}>
                      {candidate.experience}
                    </td>
                    <td className={tableCell}>
                      <span
                        className={cn(tag, "font-medium", statusStyles[candidate.status])}
                      >
                        {candidate.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <Fab href="/dashboard/recruiter/manage-jobs" />
    </>
  );
}
