import type { LucideIcon } from "lucide-react";
import { cn } from "cn";

type StatCardProps = {
  label: string;
  value: string;
  icon: LucideIcon;
  /**
   * "inline"  — label left / icon right, big value below (seeker design)
   * "stacked" — icon tile on top, optional trend right, label + value below
   *             (recruiter & admin design)
   */
  layout?: "inline" | "stacked";
  /** e.g. "↑12%" — only used by the stacked layout. */
  trend?: string;
  trendTone?: "up" | "muted";
  iconClassName?: string;
  className?: string;
};

export function StatCard({
  label,
  value,
  icon: Icon,
  layout = "stacked",
  trend,
  trendTone = "up",
  iconClassName,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-white/10 bg-[#121214] p-5",
        className,
      )}
    >
      {layout === "inline" ? (
        <>
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm text-zinc-400">{label}</p>
            <Icon className={cn("size-5 shrink-0", iconClassName)} />
          </div>
          <p className="mt-6 text-[28px] leading-none font-semibold text-white">
            {value}
          </p>
        </>
      ) : (
        <>
          <div className="flex items-center justify-between gap-3">
            <span className="flex size-10 items-center justify-center rounded-lg bg-[#1c1c1f]">
              <Icon className={cn("size-5 text-white", iconClassName)} />
            </span>
            {trend ? (
              <span
                className={cn(
                  "text-xs font-medium",
                  trendTone === "up" ? "text-emerald-400" : "text-zinc-500",
                )}
              >
                {trend}
              </span>
            ) : null}
          </div>
          <p className="mt-5 text-[13px] text-zinc-400">{label}</p>
          <p className="mt-1 text-2xl leading-none font-semibold text-white">
            {value}
          </p>
        </>
      )}
    </div>
  );
}
