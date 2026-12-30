/**
 * Canonical job types + option lists — single source of truth for the New Job
 * form, the server action, the API layer and the job tables/badges.
 * Pure types/constants: safe to import from client or server code.
 */

/** One flat object holds the whole job form — shared by the form page,
 *  the server action, and the API layer. */
export type NewJobForm = {
  jobTitle: string;
  companyName: string;
  jobCategory: string;
  jobType: string;
  remoteWork: boolean;
  jobLocation: string;
  deadline: string;
  minSalary: string;
  maxSalary: string;
  frequency: string;
  responsibilities: string;
  qualifications: string;
};

/** Lifecycle of a job post — drives StatusBadge and the list filters. */
export type JobStatus = "Active" | "Expired";

/** A job post as returned by `getJobs()` (form fields + list metadata). */
export type JobPost = NewJobForm & {
  id: string;
  applicants: number;
  status: JobStatus;
  postedAgo: string;
};

/** Options rendered by the New Job form — keep in sync with CategoryBadge. */
export const JOB_CATEGORIES: readonly string[] = [
  "design",
  "engineering",
  "product",
  "marketing",
  "sales",
  "finance",
  "other",
];

export const JOB_TYPES: readonly string[] = [
  "Full-time",
  "Part-time",
  "Contract",
  "Internship",
];

export const JOB_FREQUENCIES: readonly string[] = [
  "per hour",
  "per day",
  "per month",
  "per year",
];
