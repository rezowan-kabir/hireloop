"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "cn";

type PaginationProps = {
  /** Total number of pages — placeholder until the API reports one. */
  pageCount?: number;
};

const pageButton =
  "flex size-9 items-center justify-center rounded-lg border border-white/10 text-sm text-zinc-400 transition-colors hover:border-white/20 hover:text-white";

const currentPage = "border-white bg-white font-medium text-black hover:text-black";

/** Prev / page numbers / next — page clicks are not wired up yet. */
export function Pagination({ pageCount = 42 }: PaginationProps) {
  /** TODO: navigate to the chosen page (?page=…). Intentionally left empty. */
  function goToPage() {}

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2 pt-2">
      <button
        type="button"
        aria-label="Previous page"
        onClick={goToPage}
        className={pageButton}
      >
        <ChevronLeft className="size-4" />
      </button>

      {/* First pages shown before the ellipsis (page 1 is the static active). */}
      {[1, 2, 3].map((page) => (
        <button
          key={page}
          type="button"
          onClick={goToPage}
          aria-current={page === 1 ? "page" : undefined}
          className={cn(pageButton, page === 1 && currentPage)}
        >
          {page}
        </button>
      ))}

      <span aria-hidden="true" className="px-1 text-zinc-600">
        …
      </span>

      <button type="button" onClick={goToPage} className={pageButton}>
        {pageCount}
      </button>

      <button
        type="button"
        aria-label="Next page"
        onClick={goToPage}
        className={pageButton}
      >
        <ChevronRight className="size-4" />
      </button>
    </nav>
  );
}
