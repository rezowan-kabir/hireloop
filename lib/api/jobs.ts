
import type { JobPost } from "@/lib/types/job";
import { BASE_URL } from "@/lib/api/client";

/** Re-exported so API consumers keep a single import site. */
export type { JobPost, JobStatus } from "@/lib/types/job";

/** Jobs shown on one page of the browse-jobs results. */
export const JOBS_PER_PAGE = 6;

/** Jobs per option for each filter sidebar group (server-side facet counts). */
export type FilterCounts = {
  jobType?: Record<string, number>;
  jobCategory?: Record<string, number>;
  workMode?: Record<string, number>;
};

/** One page of results plus everything needed to build the pagination UI. */
export type JobsPage = {
  jobs: JobPost[];
  /** Jobs matching the query across ALL pages. */
  total: number;
  /** 1-based page that was actually served. */
  page: number;
  /** Page size the server used. */
  limit: number;
  counts?: FilterCounts;
};

/** Server-side pagination + filters for the browse-jobs page. */
export type JobsQuery = {
  page?: number;
  limit?: number;
  search?: string;
  jobTypes?: string[];
  categories?: string[];
  remoteWork?: boolean;
  /** "recent" | "oldest" | "salary-desc" | "salary-asc" */
  sort?: string;
};

/** Normalize one raw API row into a JobPost (shared by both fetchers). */
function normalizeJob(row: unknown, index: number): JobPost {
  const job = row as Partial<JobPost> & { _id?: string };

  return {
    jobTitle: job.jobTitle ?? "",
    companyName: job.companyName ?? "",
    jobCategory: job.jobCategory ?? "other",
    jobType: job.jobType ?? "",
    remoteWork: job.remoteWork ?? false,
    jobLocation: job.jobLocation ?? "",
    deadline: job.deadline ?? "",
    minSalary: job.minSalary ?? "",
    maxSalary: job.maxSalary ?? "",
    frequency: job.frequency ?? "per year",
    responsibilities: job.responsibilities ?? "",
    qualifications: job.qualifications ?? "",
    id: job.id ?? job._id ?? String(index),
    applicants: Number(job.applicants ?? 0),
    status: job.status === "Expired" ? "Expired" : "Active",
    postedAgo: job.postedAgo ?? "recently",
  };
}

/** Reads the `jobs` array out of either an array or `{ jobs, total }` body. */
function rowsOf(data: unknown): unknown[] {
  if (Array.isArray(data)) return data;
  if (
    typeof data === "object" &&
    data !== null &&
    "jobs" in data &&
    Array.isArray(data.jobs)
  ) {
    return data.jobs;
  }
  return [];
}

export async function getJobs(query: string = ""): Promise<JobPost[]> {
  const response = await fetch(`${BASE_URL}/jobs?${query}`, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Failed to fetch jobs (${response.status})`);
  }

  const data: unknown = await response.json();
  return rowsOf(data).map(normalizeJob);
}

/** Fetch one page of jobs — the server slices, counts and facet-counts. */
export async function getJobsPage(query: JobsQuery = {}): Promise<JobsPage> {
  const page = Math.max(1, query.page ?? 1);
  const limit = Math.max(1, query.limit ?? JOBS_PER_PAGE);

  const params = new URLSearchParams();
  params.set("page", String(page));
  params.set("limit", String(limit));
  if (query.search) params.set("search", query.search);
  for (const type of query.jobTypes ?? []) params.append("jobType", type);
  for (const category of query.categories ?? []) params.append("category", category);
  if (query.remoteWork !== undefined) {
    params.set("remoteWork", String(query.remoteWork));
  }
  if (query.sort) params.set("sort", query.sort);

  const response = await fetch(`${BASE_URL}/jobs?${params}`, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Failed to fetch jobs (${response.status})`);
  }

  const data: unknown = await response.json();
  const rows = rowsOf(data);

  // Older backends answer with a bare array — fall back to it gracefully.
  const total =
    typeof data === "object" &&
    data !== null &&
    "total" in data &&
    typeof data.total === "number"
      ? data.total
      : rows.length;

  const counts =
    typeof data === "object" && data !== null && "counts" in data
      ? (data.counts as FilterCounts)
      : undefined;

  return { jobs: rows.map(normalizeJob), total, page, limit, counts };
}

export async function deleteJob(id: string): Promise<void> {
  const response = await fetch(`${BASE_URL}/jobs/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(`Failed to delete job (${response.status})`);
  }
}
