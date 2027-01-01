import { redirect } from "next/navigation";
import { SearchX } from "lucide-react";
import { getJobsPage } from "@/lib/api/jobs";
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

/** "Remote" only → true, "On-site" only → false, both/neither → no filter. */
function remoteWorkFrom(urlSearch: URLSearchParams): boolean | undefined {
  const modes = urlSearch.getAll("work-mode");
  if (modes.length !== 1) return undefined;
  return modes[0] === "Remote";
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

  const query = urlSearch.get("q") ?? "";
  const sort = urlSearch.get("sort") ?? "";
  const filters: FilterValues = {
    jobTypes: urlSearch.getAll("job-type"),
    jobCategories: urlSearch.getAll("category"),
    workModes: urlSearch.getAll("work-mode"),
  };

  const { jobs, total, page, limit, counts } = await getJobsPage({
    page: Math.max(1, Number(urlSearch.get("page")) || 1),
    search: query || undefined,
    jobTypes: filters.jobTypes,
    categories: filters.jobCategories,
    remoteWork: remoteWorkFrom(urlSearch),
    sort: sort || undefined,
  });

  const pageCount = Math.max(1, Math.ceil(total / limit));

  // A stale ?page= past the end (data changed) falls back to the last page.
  if (total > 0 && page > pageCount) {
    if (pageCount > 1) urlSearch.set("page", String(pageCount));
    else urlSearch.delete("page");
    redirect(`/browse-jobs?${urlSearch}`);
  }

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-8 pb-16 sm:px-6">
      {/* key re-seeds each control from the URL (e.g. on browser back/forward) */}
      <JobsSearchBar key={query} initialQuery={query} />

      <div className="mt-6 grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <JobsFilters
          key={JSON.stringify(filters)}
          initialValues={filters}
          counts={counts}
        />

        <section className="min-w-0 space-y-4">
          {/* Results heading + sort */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-lg font-semibold text-white">
              Found {total.toLocaleString("en-US")} Professional{" "}
              {total === 1 ? "Job" : "Jobs"}
            </h1>
            <SortSelect key={sort} initialValue={sort || undefined} />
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
              <Pagination page={page} pageCount={pageCount} />
            </>
          )}
        </section>
      </div>
    </main>
  );
}
