"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  Bug,
  ChevronRight,
  CircleAlert,
  Clock,
  Code,
  CreditCard,
  EllipsisVertical,
  MapPin,
  Megaphone,
  Palette,
  Pencil,
  Plus,
  Server,
  Trash2,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "cn";
import { getJobs, type JobPost } from "@/lib/api/jobs";

/** jobCategory → label, accent color and icon (from the New Job form's options). */
const categoryMeta: Record<
  string,
  { label: string; text: string; tile: string; icon: LucideIcon }
> = {
  engineering: {
    label: "Engineering",
    text: "text-orange-400",
    tile: "bg-orange-500/10",
    icon: Code,
  },
  design: {
    label: "Design",
    text: "text-pink-400",
    tile: "bg-pink-500/10",
    icon: Palette,
  },
  infrastructure: {
    label: "Infrastructure",
    text: "text-sky-400",
    tile: "bg-sky-500/10",
    icon: Server,
  },
  marketing: {
    label: "Marketing",
    text: "text-violet-400",
    tile: "bg-violet-500/10",
    icon: Megaphone,
  },
  quality: {
    label: "Quality",
    text: "text-emerald-400",
    tile: "bg-emerald-500/10",
    icon: Bug,
  },
  product: {
    label: "Product",
    text: "text-blue-400",
    tile: "bg-blue-500/10",
    icon: Zap,
  },
  sales: {
    label: "Sales",
    text: "text-amber-400",
    tile: "bg-amber-500/10",
    icon: Zap,
  },
  finance: {
    label: "Finance",
    text: "text-teal-400",
    tile: "bg-teal-500/10",
    icon: CreditCard,
  },
  other: {
    label: "Other",
    text: "text-zinc-400",
    tile: "bg-white/5",
    icon: Briefcase,
  },
};

const fallbackMeta = {
  label: "Other",
  text: "text-zinc-400",
  tile: "bg-white/5",
  icon: Briefcase,
};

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

const th =
  "px-3 py-3 text-xs font-medium tracking-wider text-zinc-500 uppercase";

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

  function confirmDelete() {
    if (!pendingDelete) return;
    setJobs((current) => current.filter((job) => job.id !== pendingDelete.id));
    setPendingDelete(null);
  }

  const showTable = !loading && !error && jobs.length > 0;

  return (
    <div className="flex-1 overflow-y-auto px-6 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-zinc-500">
        <Link
          href="/dashboard/recruiter/jobs"
          className="transition-colors hover:text-white"
        >
          Manage Jobs
        </Link>
        <ChevronRight className="size-3.5 text-zinc-600" aria-hidden="true" />
        <span className="text-zinc-300">Job Listings &amp; Postings</span>
      </nav>

      {/* Header */}
      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">
            Manage Job Posts
          </h1>
          <p className="mt-1 max-w-xl text-sm text-zinc-500">
            Review live listings, monitor applicants, and update job details
            across your organization.
          </p>
        </div>
        <Button
          render={<Link href="/dashboard/recruiter/jobs/new" />}
          nativeButton={false}
          className="h-10 gap-2 bg-violet-600 px-4 text-sm font-semibold text-white hover:bg-violet-500"
        >
          <Plus className="size-4" />
          New Job Post
        </Button>
      </div>

      {/* Jobs table */}
      <div className="mt-6 overflow-x-auto rounded-xl border border-white/10">
        {loading ? (
          <TableSkeleton />
        ) : error ? (
          <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
            <span className="flex size-10 items-center justify-center rounded-full bg-red-500/10">
              <CircleAlert className="size-5 text-red-400" />
            </span>
            <div>
              <p className="font-medium text-white">Something went wrong</p>
              <p className="mt-1 text-sm text-zinc-500">{error}</p>
            </div>
            <Button
              variant="outline"
              onClick={retryLoad}
              className="border-white/10 bg-[#141416] text-zinc-200 hover:bg-[#1f1f22] hover:text-white"
            >
              Try again
            </Button>
          </div>
        ) : jobs.length === 0 ? (
          <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
            <Briefcase className="size-10 text-zinc-600" />
            <div>
              <p className="font-medium text-white">No job posts yet</p>
              <p className="mt-1 text-sm text-zinc-500">
                Create your first listing to start receiving applicants.
              </p>
            </div>
            <Button
              render={<Link href="/dashboard/recruiter/jobs/new" />}
              nativeButton={false}
              className="mt-1 gap-2 bg-violet-600 px-4 text-sm font-semibold text-white hover:bg-violet-500"
            >
              <Plus className="size-4" />
              New Job Post
            </Button>
          </div>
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
                const meta = categoryMeta[job.jobCategory] ?? fallbackMeta;
                const Icon = meta.icon;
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
                        <span
                          className={cn(
                            "flex size-9 shrink-0 items-center justify-center rounded-lg",
                            meta.tile,
                          )}
                        >
                          <Icon className={cn("size-4", meta.text)} />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-medium text-white">
                            {job.jobTitle}
                          </p>
                          <p className={cn("text-xs", meta.text)}>
                            {meta.label}
                          </p>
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
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap",
                          job.status === "Active"
                            ? "bg-emerald-500/10 text-emerald-400"
                            : "bg-zinc-500/10 text-zinc-400",
                        )}
                      >
                        <span
                          className={cn(
                            "size-1.5 rounded-full",
                            job.status === "Active"
                              ? "bg-emerald-400"
                              : "bg-zinc-500",
                          )}
                        />
                        {job.status}
                      </span>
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

      {/* Delete confirmation */}
      <AlertDialog
        open={pendingDelete !== null}
        onOpenChange={(open) => {
          if (!open) setPendingDelete(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this job post?</AlertDialogTitle>
            <AlertDialogDescription>
              {pendingDelete ? (
                <>
                  <span className="font-medium text-foreground">
                    {pendingDelete.jobTitle}
                  </span>{" "}
                  at {pendingDelete.companyName} will be removed permanently.
                  This can&apos;t be undone.
                </>
              ) : (
                "This action can't be undone."
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive text-white hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
