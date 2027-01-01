import { SearchX } from "lucide-react";
import { getJobs } from "@/lib/api/jobs";
import { card } from "@/lib/styles";
import { StatePanel } from "@/app/components/StatePanel";
import { JobsSearchBar } from "@/app/components/jobs/JobsSearchBar";
import { JobsFilters, type FilterValues } from "@/app/components/jobs/JobsFilters";
import { SortSelect } from "@/app/components/jobs/SortSelect";
import { JobCard } from "@/app/components/jobs/JobCard";
import { Pagination } from "@/app/components/jobs/Pagination";

/** Live search results (searchParams + no-store fetch) — render per request
 *  instead of attempting a static prerender at build time. */
export const instant = false;

type BrowseJobsPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

/** How many jobs fall into each option of a filter group (drives the counts). */
function countBy(values: string[]): Record<string, number> {
  return values.reduce<Record<string, number>>((counts, value) => {
    counts[value] = (counts[value] ?? 0) + 1;
    return counts;
  }, {});
}

export default async function BrowseJobsPage({
  searchParams,
}: BrowseJobsPageProps) {
  const search = await searchParams;
  const urlSearch = new URLSearchParams();
  for (const [key, value] of Object.entries(search)) {
    if (value === undefined) continue;
    for (const item of Array.isArray(value) ? value : [value]) {
      urlSearch.append(key, item);
    }
  }

  const jobs = await getJobs(urlSearch.toString());

  /** Filter state read straight from the URL — seeds the sidebar checkboxes. */
  const filters: FilterValues = {
    jobTypes: urlSearch.getAll("job-type"),
    jobCategories: urlSearch.getAll("category"),
    workModes: urlSearch.getAll("work-mode"),
  };

  const counts = {
    jobType: countBy(jobs.map((job) => job.jobType)),
    jobCategory: countBy(jobs.map((job) => job.jobCategory)),
    workMode: countBy(
      jobs.map((job) => (job.remoteWork ? "Remote" : "On-site")),
    ),
  };

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-8 pb-16 sm:px-6">
      <JobsSearchBar initialQuery={urlSearch.get("q") ?? ""} />

      <div className="mt-6 grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <JobsFilters initialValues={filters} counts={counts} />

        <section className="min-w-0 space-y-4">
          {/* Results heading + sort */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-lg font-semibold text-white">
              Found {jobs.length.toLocaleString("en-US")} Professional{" "}
              {jobs.length === 1 ? "Job" : "Jobs"}
            </h1>
            <SortSelect initialValue={urlSearch.get("sort") ?? undefined} />
          </div>

          {jobs.length === 0 ? (
            <div className={card}>
              <StatePanel
                icon={<SearchX className="size-10 text-zinc-600" />}
                title="No jobs found"
                description="Try adjusting your search or filters to see more results."
              />
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {jobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
              <Pagination />
            </>
          )}
        </section>
      </div>
    </main>
  );
}
