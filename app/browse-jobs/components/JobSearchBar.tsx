"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "cn";
import { darkInput } from "@/lib/styles";

type JobSearchBarProps = {
  /** Current `q` URL param — pre-fills the field. */
  initialQuery?: string;
};

/** Search panel above the results: keyword input + "Search Jobs" button. */
export function JobSearchBar({ initialQuery = "" }: JobSearchBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(initialQuery);

  /** Apply the search: rewrite `q` and start over at page 1. */
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const params = new URLSearchParams(searchParams);
    const nextQuery = query.trim();
    if (nextQuery) params.set("q", nextQuery);
    else params.delete("q");
    params.delete("page");

    const queryString = params.toString();
    router.push(queryString ? `/browse-jobs?${queryString}` : "/browse-jobs");
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#121214] p-3"
    >
      <div className="relative min-w-0 flex-1">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500"
        />
        <Input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by job title, keywords..."
          aria-label="Search by job title or keywords"
          className={cn(darkInput, "rounded-lg pl-9")}
        />
      </div>
      <Button
        type="submit"
        className="h-11 rounded-lg bg-white px-5 font-semibold text-black hover:bg-zinc-200"
      >
        Search Jobs
      </Button>
    </form>
  );
}
