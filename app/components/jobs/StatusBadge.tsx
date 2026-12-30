import { cn } from "cn";
import type { JobStatus } from "@/lib/types/job";

/** Re-exported for backwards compatibility — the canonical type lives in
 *  @/lib/types/job. */
export type { JobStatus } from "@/lib/types/job";

/** Pill showing whether a job post is Active or Expired. */
export function StatusBadge({
  status,
  className,
}: {
  status: JobStatus;
  className?: string;
}) {
  const active = status === "Active";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap",
        active ? "bg-emerald-500/10 text-emerald-400" : "bg-zinc-500/10 text-zinc-400",
        className,
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          active ? "bg-emerald-400" : "bg-zinc-500",
        )}
      />
      {status}
    </span>
  );
}
