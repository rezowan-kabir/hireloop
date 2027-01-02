"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { JOB_CATEGORIES, JOB_TYPES } from "@/lib/types/job";
import type { FilterCounts } from "@/lib/api/jobs";
import { card } from "@/lib/styles";
import { FilterCheckbox, FilterSection } from "./FilterSection";

/** Work modes derived from the form's boolean `remoteWork` field. */
const WORK_MODES = ["Remote", "On-site"] as const;

/** Filter state mirrored in the URL — job type & category take ONE value
 *  each ("" = all), work mode stays multi-select. */
export type FilterValues = {
  jobType: string;
  jobCategory: string;
  workModes: string[];
};

type JobFilterPanelProps = {
  /** Values currently in the URL — seeds the checkboxes on first render. */
  initialValues?: FilterValues;
  /** Jobs per option, keyed by option value (missing entries show no count). */
  counts?: FilterCounts;
};

const emptyValues: FilterValues = {
  jobType: "",
  jobCategory: "",
  workModes: [],
};

/** "engineering" → "Engineering" (category options are stored lowercase). */
function categoryLabel(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/** Sidebar card with the checkbox filter groups of the job form fields. */
export function JobFilterPanel({
  initialValues = emptyValues,
  counts,
}: JobFilterPanelProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selected, setSelected] = useState<FilterValues>(initialValues);

  /** Single-select group: picking an option replaces the current one —
   *  clicking the selected option clears it back to "all". */
  function selectOne(group: "jobType" | "jobCategory", value: string) {
    const isCurrent = selected[group] === value;
    const next: FilterValues =
      group === "jobType"
        ? { ...selected, jobType: isCurrent ? "" : value }
        : { ...selected, jobCategory: isCurrent ? "" : value };
    setSelected(next);
    applyFilters(next);
  }

  /** Work mode group: toggle one option on/off. */
  function toggleWorkMode(value: string) {
    const next: FilterValues = {
      ...selected,
      workModes: selected.workModes.includes(value)
        ? selected.workModes.filter((item) => item !== value)
        : [...selected.workModes, value],
    };
    setSelected(next);
    applyFilters(next);
  }

  /** Set a single-value param, or drop it when empty ("all"). */
  function setOrDelete(params: URLSearchParams, key: string, value: string) {
    if (value) params.set(key, value);
    else params.delete(key);
  }

  /** Rewrite the filter params in the URL and start over at page 1. */
  function applyFilters(next: FilterValues) {
    const params = new URLSearchParams(searchParams);
    setOrDelete(params, "job-type", next.jobType);
    setOrDelete(params, "category", next.jobCategory);
    params.delete("work-mode");
    for (const mode of next.workModes) params.append("work-mode", mode);
    params.delete("page");
    router.push(`/browse-jobs?${params}`);
  }

  /** "All Jobs": drop the search + every filter and show the full list
   *  (the sort order is kept — it doesn't change which jobs match). */
  function showAllJobs() {
    const params = new URLSearchParams(searchParams);
    for (const param of ["q", "job-type", "category", "work-mode", "page"]) {
      params.delete(param);
    }
    const query = params.toString();
    router.push(query ? `/browse-jobs?${query}` : "/browse-jobs");
  }

  return (
    <aside className={`${card} self-start space-y-6 p-5 lg:sticky lg:top-24`}>
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-white">Filters</h2>
        <button
          type="button"
          onClick={showAllJobs}
          className="rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
        >
          All Jobs
        </button>
      </div>

      <FilterSection title="Job Type">
        {JOB_TYPES.map((type) => (
          <FilterCheckbox
            key={type}
            label={type}
            count={counts?.jobType?.[type]}
            checked={selected.jobType === type}
            onChange={() => selectOne("jobType", type)}
          />
        ))}
      </FilterSection>

      <FilterSection title="Category">
        {JOB_CATEGORIES.map((category) => (
          <FilterCheckbox
            key={category}
            label={categoryLabel(category)}
            count={counts?.jobCategory?.[category]}
            checked={selected.jobCategory === category}
            onChange={() => selectOne("jobCategory", category)}
          />
        ))}
      </FilterSection>

      <FilterSection title="Work Mode">
        {WORK_MODES.map((mode) => (
          <FilterCheckbox
            key={mode}
            label={mode}
            count={counts?.workMode?.[mode]}
            checked={selected.workModes.includes(mode)}
            onChange={() => toggleWorkMode(mode)}
          />
        ))}
      </FilterSection>
    </aside>
  );
}
