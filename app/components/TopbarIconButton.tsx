import type { LucideIcon } from "lucide-react";
import { cn } from "cn";
import { topbarIconButton } from "@/lib/styles";

type TopbarIconButtonProps = {
  /** Accessible name — also the tooltip. */
  label: string;
  icon: LucideIcon;
  /** Unread dot colour, e.g. "bg-red-500". Omit for a plain button. */
  dotClassName?: string;
  className?: string;
};

/** Square icon button in the dashboard top bar, with an optional unread dot. */
export function TopbarIconButton({
  label,
  icon: Icon,
  dotClassName,
  className,
}: TopbarIconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(topbarIconButton, className)}
    >
      <Icon className="size-5" />
      {dotClassName ? (
        <span
          className={cn(
            "absolute -top-0.5 -right-0.5 size-2 rounded-full",
            dotClassName,
          )}
          aria-hidden="true"
        />
      ) : null}
    </button>
  );
}
