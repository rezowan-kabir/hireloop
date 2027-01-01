"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/** Sort options — `value` is what lands in the `sort` URL param. */
const SORT_OPTIONS = [
  { value: "recent", label: "Most Recent" },
  { value: "oldest", label: "Oldest First" },
  { value: "salary-desc", label: "Salary: High to Low" },
  { value: "salary-asc", label: "Salary: Low to High" },
];

/** value → label map so <SelectValue> shows the label, not the raw value. */
const SORT_ITEMS: Record<string, string> = Object.fromEntries(
  SORT_OPTIONS.map((option) => [option.value, option.label]),
);

type SortSelectProps = {
  /** Current `sort` URL param — falls back to "Most Recent". */
  initialValue?: string;
};

/** "Sort by:" label + dropdown shown next to the results heading. */
export function SortSelect({ initialValue = "recent" }: SortSelectProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(initialValue);

  function handleChange(next: string | null) {
    if (!next) return;
    setValue(next);
    applySort(next);
  }

  /** Rewrite `sort` in the URL (default order keeps the URL clean) and
   *  start over at page 1 — a new order makes the old page meaningless. */
  function applySort(next: string) {
    const params = new URLSearchParams(searchParams);
    if (next === "recent") params.delete("sort");
    else params.set("sort", next);
    params.delete("page");
    router.push(`/browse-jobs?${params}`);
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-zinc-500">Sort by:</span>
      <Select value={value} items={SORT_ITEMS} onValueChange={handleChange}>
        <SelectTrigger className="h-9 border-white/10 bg-[#141416] text-zinc-200">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {SORT_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
