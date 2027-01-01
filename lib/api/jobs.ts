
import type { JobPost } from "@/lib/types/job";
import { BASE_URL } from "@/lib/api/client";

/** Re-exported so API consumers keep a single import site. */
export type { JobPost, JobStatus } from "@/lib/types/job";

export async function getJobs(query: string = ""): Promise<JobPost[]> {
  const response = await fetch(`${BASE_URL}/jobs?${query}`, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Failed to fetch jobs (${response.status})`);
  }

  const data: unknown = await response.json();
  const rows = Array.isArray(data)
    ? data
    : typeof data === "object" && data !== null && "jobs" in data &&
        Array.isArray(data.jobs)
      ? data.jobs
      : [];

  return rows.map((row, index) => {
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
  });
}

export async function deleteJob(id: string): Promise<void> {
  const response = await fetch(`${BASE_URL}/jobs/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(`Failed to delete job (${response.status})`);
  }
}