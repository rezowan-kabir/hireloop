
import type { NewJobForm } from "@/lib/actions/jobs";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

export type JobPost = NewJobForm & {
  id: string;
  applicants: number;
  status: "Active" | "Expired";
  postedAgo: string;
};

export async function getJobs(): Promise<JobPost[]> {
  const response = await fetch(`${BASE_URL}/jobs`, { cache: "no-store" });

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