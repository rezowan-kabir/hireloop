import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "cn";
import { sectionLink } from "@/lib/styles";

type SectionHeaderProps = {
  title: string;
  /** Heading level — the seeker dashboard uses an h1, the rest an h2. */
  as?: "h1" | "h2";
  /** Destination of the trailing "View all" style link. */
  href?: string;
  linkLabel?: string;
  /** Fully custom trailing content — wins over `href` when both are given. */
  action?: ReactNode;
  titleClassName?: string;
  className?: string;
};

/** Section title row: heading on the left, link/action on the right.
 *  Used by the "Recent Applications" / "Recent Activity" / transactions blocks. */
export function SectionHeader({
  title,
  as: Heading = "h2",
  href,
  linkLabel,
  action,
  titleClassName,
  className,
}: SectionHeaderProps) {
  const trailing =
    action ??
    (href && linkLabel ? (
      <Link href={href} className={sectionLink}>
        {linkLabel}
      </Link>
    ) : null);

  return (
    <div className={cn("flex items-center justify-between", className)}>
      <Heading
        className={cn("text-xl font-semibold text-white", titleClassName)}
      >
        {title}
      </Heading>
      {trailing}
    </div>
  );
}
