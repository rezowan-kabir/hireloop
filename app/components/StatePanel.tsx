import type { ReactNode } from "react";
import { cn } from "cn";

type StatePanelProps = {
  /** Icon (or icon tile) shown above the title. */
  icon: ReactNode;
  title: string;
  description?: string;
  /** Call-to-action rendered below the text (e.g. a Button). */
  action?: ReactNode;
  className?: string;
};

/** Centered empty/error block: icon, title, description, optional action. */
export function StatePanel({
  icon,
  title,
  description,
  action,
  className,
}: StatePanelProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-3 px-6 py-16 text-center",
        className,
      )}
    >
      {icon}
      <div>
        <p className="font-medium text-white">{title}</p>
        {description ? (
          <p className="mt-1 text-sm text-zinc-500">{description}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}
