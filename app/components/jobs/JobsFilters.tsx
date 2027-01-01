"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { JOB_CATEGORIES, JOB_TYPES } from "@/lib/types/job";
import type { FilterCounts } from "@/lib/api/jobs";
import { card } from "@/lib/styles";
import { FilterCheckbox, FilterSection } from "./FilterSection";

/** Work modes derived from the form's boolean `remoteWork` field. */
const WORK_MODES = ["Remote", "On-site"] as const;

/** Selected values per filter group — mirrors the URL params of the same name. */
export type FilterValues = {
  jobTypes: string[];
  jobCategories: string[];
  workModes: string[];
};

type JobsFiltersProps = {
  /** Values currently in the URL — seeds the checkboxes on first render. */
  initialValues?: FilterValues;
  /** Jobs per option, keyed by option value (missing entries show no count). */
  counts?: FilterCounts;
};

const emptyValues: FilterValues = {
  jobTypes: [],
  jobCategories: [],
  workModes: [],
};

/** "engineering" → "Engineering" (category options are stored lowercase). */
function categoryLabel(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/** Sidebar card with the checkbox filter groups of the job form fields. */
export function JobsFilters({
  initialValues = emptyValues,
  counts,
}: JobsFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selected, setSelected] = useState<FilterValues>(initialValues);

  /** Add or remove one option from its group, then apply the change. */
  function toggle(group: keyof FilterValues, value: string) {
    const next: FilterValues = {
      ...selected,
      [group]: selected[group].includes(value)
        ? selected[group].filter((item) => item !== value)
        : [...selected[group], value],
    };
    setSelected(next);
    applyFilters(next);
  }

  /** Rewrite the filter params in the URL and start over at page 1. */
  function applyFilters(next: FilterValues) {
    const params = new URLSearchParams(searchParams);
    const groups = [
      ["job-type", next.jobTypes],
      ["category", next.jobCategories],
      ["work-mode", next.workModes],
    ] as const;
    for (const [param, values] of groups) {
      params.delete(param);
      for (const value of values) params.append(param, value);
    }
    params.delete("page");
    router.push(`/browse-jobs?${params}`);
  }

  return (
    <aside className={`${card} self-start space-y-6 p-5 lg:sticky lg:top-24`}>
      <h2 className="text-base font-semibold text-white">Filters</h2>

      <FilterSection title="Job Type">
        {JOB_TYPES.map((type) => (
          <FilterCheckbox
            key={type}
            label={type}
            count={counts?.jobType?.[type]}
            checked={selected.jobTypes.includes(type)}
            onChange={() => toggle("jobTypes", type)}
          />
        ))}
      </FilterSection>

      <FilterSection title="Category">
        {JOB_CATEGORIES.map((category) => (
          <FilterCheckbox
            key={category}
            label={categoryLabel(category)}
            count={counts?.jobCategory?.[category]}
            checked={selected.jobCategories.includes(category)}
            onChange={() => toggle("jobCategories", category)}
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
            onChange={() => toggle("workModes", mode)}
          />
        ))}
      </FilterSection>
    </aside>
  );
}
