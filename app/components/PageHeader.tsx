import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Crumb = { label: string; href?: string };

type PageHeaderProps = {
  /** Breadcrumb trail — the last item renders as the current page (no link). */
  breadcrumbs: Crumb[];
  title: string;
  description?: string;
  /** Right-aligned action slot (e.g. a primary Button). */
  action?: ReactNode;
  className?: string;
};

/** Breadcrumb + page title + description + right-aligned action. */
export function PageHeader({
  breadcrumbs,
  title,
  description,
  action,
  className,
}: PageHeaderProps) {
  return (
    <div className={className}>
      <nav className="flex items-center gap-1.5 text-sm text-zinc-500">
        {breadcrumbs.map((crumb, index) => (
          <Fragment key={crumb.label}>
            {index > 0 ? (
              <ChevronRight
                className="size-3.5 text-zinc-600"
                aria-hidden="true"
              />
            ) : null}
            {crumb.href && index < breadcrumbs.length - 1 ? (
              <Link
                href={crumb.href}
                className="transition-colors hover:text-white"
              >
                {crumb.label}
              </Link>
            ) : (
              <span className="text-zinc-300">{crumb.label}</span>
            )}
          </Fragment>
        ))}
      </nav>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">{title}</h1>
          {description ? (
            <p className="mt-1 max-w-xl text-sm text-zinc-500">{description}</p>
          ) : null}
        </div>
        {action}
      </div>
    </div>
  );
}
