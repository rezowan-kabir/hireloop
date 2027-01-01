"use client";

import { useState } from "react";
import { Banknote, Bookmark, Building2, Clock, Wifi } from "lucide-react";
import { cn } from "cn";
import { card, tag } from "@/lib/styles";
import { formatSalary, frequencyShort } from "@/lib/format";
import type { JobPost } from "@/lib/api/jobs";
import { CategoryIcon } from "./CategoryBadge";

type JobCardProps = {
  job: JobPost;
};

const pill = cn(tag, "gap-1.5 border border-white/10 bg-white/5 text-zinc-300");

/** Result row: category tile, title, company/location and the tag list. */
export function JobCard({ job }: JobCardProps) {
  const [saved, setSaved] = useState(false);

  const location = job.remoteWork
    ? `${job.jobLocation} (Remote)`
    : job.jobLocation;

  const frequency =
    frequencyShort[job.frequency] ?? job.frequency.replace("per ", "");

  const salary =
    job.minSalary && job.maxSalary
      ? `€${formatSalary(job.minSalary)} – €${formatSalary(job.maxSalary)} / ${frequency}`
      : null;

  return (
    <article
      className={cn(card, "flex gap-4 p-5 transition-colors hover:border-white/20")}
    >
      <CategoryIcon category={job.jobCategory} className="size-10" />

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="truncate font-semibold text-white">{job.jobTitle}</h2>
            <p className="mt-1 truncate text-sm text-zinc-400">
              {job.companyName} · {location}
            </p>
          </div>

          {/* TODO: persist saved jobs per user — toggles visually only for now. */}
          <button
            type="button"
            aria-label={saved ? "Remove saved job" : "Save job"}
            aria-pressed={saved}
            onClick={() => setSaved((current) => !current)}
            className="rounded-md p-1.5 text-zinc-500 transition-colors hover:text-white"
          >
            <Bookmark className={cn("size-4", saved && "fill-current text-white")} />
          </button>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {salary ? (
            <span className={pill}>
              <Banknote className="size-3.5 text-zinc-500" aria-hidden="true" />
              {salary}
            </span>
          ) : null}
          {job.jobType ? (
            <span className={pill}>
              <Clock className="size-3.5 text-zinc-500" aria-hidden="true" />
              {job.jobType}
            </span>
          ) : null}
          <span className={pill}>
            {job.remoteWork ? (
              <Wifi className="size-3.5 text-zinc-500" aria-hidden="true" />
            ) : (
              <Building2 className="size-3.5 text-zinc-500" aria-hidden="true" />
            )}
            {job.remoteWork ? "Remote" : "On-site"}
          </span>
        </div>
      </div>
    </article>
  );
}
