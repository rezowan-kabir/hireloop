"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "cn";

type PaginationProps = {
  /** Currently shown page (1-based). */
  page: number;
  /** Total number of pages — calculated from total jobs / page size. */
  pageCount: number;
};

const pageButton =
  "flex size-9 items-center justify-center rounded-lg border border-white/10 text-sm text-zinc-400 transition-colors hover:border-white/20 hover:text-white disabled:pointer-events-none disabled:opacity-40";

const currentPage =
  "border-white bg-white font-medium text-black hover:text-black";

/** 1 … 4 5 6 … 42 — first page, last page and current ±1, ellipsis for gaps. */
function pageItems(page: number, pageCount: number): (number | "…")[] {
  if (pageCount <= 7) {
    return Array.from({ length: pageCount }, (_, index) => index + 1);
  }
  const wanted = [...new Set([1, pageCount, page - 1, page, page + 1])]
    .filter((value) => value >= 1 && value <= pageCount)
    .sort((a, b) => a - b);

  const items: (number | "…")[] = [];
  let previous = 0;
  for (const value of wanted) {
    if (value - previous > 1) items.push("…");
    items.push(value);
    previous = value;
  }
  return items;
}

/** Prev / page numbers / next — keeps every search & filter param in the URL. */
export function Pagination({ page, pageCount }: PaginationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  /** Navigate to `target`, preserving the current search/filter state. */
  function goToPage(target: number) {
    const params = new URLSearchParams(searchParams);
    if (target <= 1) params.delete("page");
    else params.set("page", String(target));
    router.push(`/browse-jobs?${params}`);
  }

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2 pt-2">
      <button
        type="button"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => goToPage(page - 1)}
        className={pageButton}
      >
        <ChevronLeft className="size-4" />
      </button>

      {pageItems(page, pageCount).map((item, index) =>
        typeof item === "number" ? (
          <button
            key={item}
            type="button"
            onClick={() => goToPage(item)}
            aria-current={item === page ? "page" : undefined}
            className={cn(pageButton, item === page && currentPage)}
          >
            {item}
          </button>
        ) : (
          <span key={`gap-${index}`} aria-hidden="true" className="px-1 text-zinc-600">
            …
          </span>
        ),
      )}

      <button
        type="button"
        aria-label="Next page"
        disabled={page >= pageCount}
        onClick={() => goToPage(page + 1)}
        className={pageButton}
      >
        <ChevronRight className="size-4" />
      </button>
    </nav>
  );
}
