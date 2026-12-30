/**
 * View-model types for the dashboard pages (admin / recruiter / seeker).
 * Kept out of the pages so the shape of a row is defined once.
 */
import type { LucideIcon } from "lucide-react";

/** One entry in a dashboard metrics section (rendered by StatCard). */
export type StatItem = {
  label: string;
  value: string;
  icon: LucideIcon;
  /** Stacked layout only, e.g. "↑12%". */
  trend?: string;
  trendTone?: "up" | "muted";
  iconClassName?: string;
};

export type CandidateStatus =
  | "Interviewing"
  | "New"
  | "Reviewing"
  | "Rejected";

/** Row of the recruiter dashboard's "Recent Applications" table. */
export type Candidate = {
  name: string;
  role: string;
  date: string;
  experience: string;
  status: CandidateStatus;
  gradient: string;
};

export type TransactionStatus = "Success" | "Pending" | "Failed";

/** Row of the admin dashboard's "Recent Subscription Transactions" table. */
export type Transaction = {
  user: string;
  company: string;
  plan: string;
  id: string;
  amount: string;
  date: string;
  status: TransactionStatus;
  gradient: string;
};

/** One line in the seeker dashboard's "Recent Activity" feed. */
export type ActivityItem = {
  icon: LucideIcon;
  /** Text colour class for the icon tile, e.g. "text-emerald-400". */
  tone: string;
  text: string;
  highlight?: string;
  time: string;
};
