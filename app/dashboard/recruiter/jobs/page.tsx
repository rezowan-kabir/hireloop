"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  CircleAlert,
  Clock,
  EllipsisVertical,
  MapPin,
  Pencil,
  Plus,
  Trash2,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "cn";
import { panel, primaryButton, tableHeaderCell } from "@/lib/styles";
import { getJobs, type JobPost } from "@/lib/api/jobs";
import DeleteJobDialog from "@/app/components/DeleteJobDialog";
import { PageHeader } from "@/app/components/PageHeader";
import { StatePanel } from "@/app/components/StatePanel";
import { CategoryIcon, CategoryLabel } from "@/app/components/jobs/CategoryBadge";
import { StatusBadge } from "@/app/components/jobs/StatusBadge";

const frequencyShort: Record<string, string> = {
  "per hour": "hr",
  "per day": "day",
  "per month": "mo",
  "per year": "yr",
};

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** "90000" → "90k", "25" → "25" (form stores raw numbers as strings). */
function formatSalary(value: string) {
  const n = Number(value);
  if (!Number.isFinite(n)) return value;
  if (n >= 1000) {
    const k = n / 1000;
    return `${Number.isInteger(k) ? k : k.toFixed(1)}k`;
  }
  return `${n}`;
}

/** "2025-05-30" → "May 30, 2025" (parsed manually to avoid UTC drift). */
function formatDeadline(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${monthNames[m - 1]} ${String(d).padStart(2, "0")}, ${y}`;
}

const th = tableHeaderCell;

/** Placeholder rows shown while the first fetch is in flight. */
function TableSkeleton() {
  return (
    <div className="divide-y divide-white/5" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, index) => (
        <div
          key={index}
          className="flex items-center gap-3 bg-[#121214] px-3 py-3.5"
        >
          <Skeleton className="size-9 shrink-0 rounded-lg" />
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-4 w-44 max-w-full" />
            <Skeleton className="h-3 w-24" />
          </div>
          <Skeleton className="hidden h-4 w-32 sm:block" />
          <Skeleton className="hidden h-6 w-20 rounded-full lg:block" />
          <Skeleton className="hidden h-4 w-24 lg:block" />
          <Skeleton className="hidden h-4 w-28 lg:block" />
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="hidden h-9 w-28 md:block" />
        </div>
      ))}
    </div>
  );
}

export default function ManageJobsPage() {
  const router = useRouter();
  const [jobs, setJobs] = useState<JobPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  /** Job queued for deletion — non-null keeps the confirm dialog open. */
  const [pendingDelete, setPendingDelete] = useState<JobPost | null>(null);

  /** Promise-chain form so the effect only kicks off async work — no setState
   *  runs synchronously inside the effect body. */
  const loadJobs = useCallback(
    () =>
      getJobs()
        .then((rows) => {
          setJobs(rows);
          setError(null);
        })
        .catch((cause: unknown) => {
          console.error(cause);
          setError(
            "We couldn't load your job posts. Check your connection and try again.",
          );
        })
        .finally(() => {
          setLoading(false);
        }),
    [],
  );

  useEffect(() => {
    void loadJobs();
  }, [loadJobs]);

  /** Event handler only — setState here is fine, unlike in the effect above. */
  function retryLoad() {
    setLoading(true);
    setError(null);
    void loadJobs();
  }

  function toggleStatus(id: string) {
    setJobs((current) =>
      current.map((job) =>
        job.id === id
          ? {
              ...job,
              status: job.status === "Active" ? "Expired" : "Active",
            }
          : job,
      ),
    );
  }

  function handleJobDeleted(id: string) {
    setJobs((current) => current.filter((job) => job.id !== id));
  }

  const showTable = !loading && !error && jobs.length > 0;

  return (
    <div className="flex-1 overflow-y-auto px-6 py-6">
      {/* Breadcrumb + header */}
      <PageHeader
        breadcrumbs={[
          { label: "Manage Jobs", href: "/dashboard/recruiter/jobs" },
          { label: "Job Listings & Postings" },
        ]}
        title="Manage Job Posts"
        description="Review live listings, monitor applicants, and update job details across your organization."
        action={
          <Button
            render={<Link href="/dashboard/recruiter/jobs/new" />}
            nativeButton={false}
            className={cn("h-10 px-4", primaryButton)}
          >
            <Plus className="size-4" />
            New Job Post
          </Button>
        }
      />

      {/* Jobs table */}
      <div className={`mt-6 overflow-x-auto ${panel}`}>
        {loading ? (
          <TableSkeleton />
        ) : error ? (
          <StatePanel
            icon={
              <span className="flex size-10 items-center justify-center rounded-full bg-red-500/10">
                <CircleAlert className="size-5 text-red-400" />
              </span>
            }
            title="Something went wrong"
            description={error}
            action={
              <Button
                variant="outline"
                onClick={retryLoad}
                className="border-white/10 bg-[#141416] text-zinc-200 hover:bg-[#1f1f22] hover:text-white"
              >
                Try again
              </Button>
            }
          />
        ) : jobs.length === 0 ? (
          <StatePanel
            icon={<Briefcase className="size-10 text-zinc-600" />}
            title="No job posts yet"
            description="Create your first listing to start receiving applicants."
            action={
              <Button
                render={<Link href="/dashboard/recruiter/jobs/new" />}
                nativeButton={false}
                className={cn("mt-1 px-4", primaryButton)}
              >
                <Plus className="size-4" />
                New Job Post
              </Button>
            }
          />
        ) : showTable ? (
          <table className="w-full min-w-[25rem] text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-[#141416]">
                <th className={`${th} text-left`}>Job Title &amp; Dept</th>
                <th className={`${th} hidden text-left sm:table-cell`}>
                  Company &amp; Location
                </th>
                <th className={`${th} hidden text-left lg:table-cell`}>Type</th>
                <th className={`${th} hidden text-left lg:table-cell`}>
                  Compensation
                </th>
                <th className={`${th} hidden text-left lg:table-cell`}>
                  Applicants
                </th>
                <th className={`${th} text-left`}>Status</th>
                <th className={`${th} hidden text-left md:table-cell`}>
                  Deadline
                </th>
                <th className={`${th} text-right`}>Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {jobs.map((job) => {
                const locationLabel = job.remoteWork
                  ? `Remote (${job.jobLocation})`
                  : job.jobLocation;

                return (
                  <tr
                    key={job.id}
                    className="bg-[#121214] transition-colors hover:bg-white/[0.02]"
                  >
                    {/* Title + department (company/location mirrored here on mobile) */}
                    <td className="px-3 py-3.5">
                      <div className="flex items-center gap-3">
                        <CategoryIcon category={job.jobCategory} />
                        <div className="min-w-0">
                          <p className="truncate font-medium text-white">
                            {job.jobTitle}
                          </p>
                          <CategoryLabel category={job.jobCategory} />
                          <p className="mt-0.5 truncate text-xs text-zinc-500 sm:hidden">
                            {job.companyName} · {locationLabel}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Company + location */}
                    <td className="hidden px-3 py-3.5 sm:table-cell">
                      <p className="font-medium text-zinc-200">
                        {job.companyName}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-zinc-500">
                        <MapPin className="size-3.5 shrink-0" />
                        <span className="truncate">{locationLabel}</span>
                      </p>
                    </td>

                    {/* Employment type */}
                    <td className="hidden px-3 py-3.5 lg:table-cell">
                      <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium whitespace-nowrap text-zinc-300">
                        {job.jobType}
                      </span>
                    </td>

                    {/* Compensation */}
                    <td className="hidden px-3 py-3.5 whitespace-nowrap text-zinc-300 lg:table-cell">
                      €{formatSalary(job.minSalary)} – €
                      {formatSalary(job.maxSalary)} /{" "}
                      {frequencyShort[job.frequency] ??
                        job.frequency.replace("per ", "")}
                    </td>

                    {/* Applicants */}
                    <td className="hidden px-3 py-3.5 lg:table-cell">
                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-zinc-300">
                        <Users className="size-4 text-zinc-500" />
                        {job.applicants} Candidates
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-3 py-3.5">
                      <StatusBadge status={job.status} />
                    </td>

                    {/* Deadline + posted age */}
                    <td className="hidden px-3 py-3.5 whitespace-nowrap md:table-cell">
                      <p className="text-zinc-200">
                        {formatDeadline(job.deadline)}
                      </p>
                      <p className="mt-0.5 text-xs text-zinc-500">
                        {job.status === "Expired"
                          ? "Closed"
                          : `Posted ${job.postedAgo}`}
                      </p>
                    </td>

                    {/* Actions */}
                    <td className="px-3 py-3.5 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          render={
                            <Link
                              href={`/dashboard/recruiter/jobs/new?edit=${job.id}`}
                            />
                          }
                          nativeButton={false}
                          size="sm"
                          className="gap-1.5 border border-violet-500/40 bg-violet-500/10 text-violet-300 hover:border-violet-500/60 hover:bg-violet-500/20 hover:text-white"
                        >
                          <Pencil className="size-3.5" />
                          <span className="hidden sm:inline">Update</span>
                        </Button>
                        <button
                          type="button"
                          aria-label={`Delete ${job.jobTitle}`}
                          onClick={() => setPendingDelete(job)}
                          className="rounded-md p-2 text-zinc-500 transition-colors hover:bg-red-500/10 hover:text-red-400"
                        >
                          <Trash2 className="size-4" />
                        </button>
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            aria-label={`More actions for ${job.jobTitle}`}
                            className="rounded-md p-2 text-zinc-500 transition-colors outline-none hover:bg-white/10 hover:text-white"
                          >
                            <EllipsisVertical className="size-4" />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-44">
                            <DropdownMenuItem
                              onClick={() =>
                                router.push(
                                  `/dashboard/recruiter/jobs/new?edit=${job.id}`,
                                )
                              }
                            >
                              <Pencil />
                              Edit Job
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => toggleStatus(job.id)}
                            >
                              <Clock />
                              {job.status === "Active"
                                ? "Mark as Expired"
                                : "Reactivate Job"}
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              variant="destructive"
                              onClick={() => setPendingDelete(job)}
                            >
                              <Trash2 />
                              Delete Job
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : null}
      </div>

      <DeleteJobDialog
        job={pendingDelete}
        open={pendingDelete !== null}
        onOpenChange={(open) => {
          if (!open) setPendingDelete(null);
        }}
        onDeleted={(id) => {
          handleJobDeleted(id);
          setPendingDelete(null);
        }}
      />
    </div>
  );
}
