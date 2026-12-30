/**
 * Shared Tailwind class strings — one place to tune the dark dashboard theme.
 * Pure constants: no runtime logic, safe to import anywhere (client or server).
 */

/** Border-only panel wrapper (no background — rows provide their own). */
export const panel = "rounded-xl border border-white/10";

/** Standard surface card. Append your own padding, e.g. `${card} p-5`. */
export const card = "rounded-xl border border-white/10 bg-[#121214]";

/** Muted surface card (sidebars, table headers, inputs). */
export const cardMuted = "rounded-xl border border-white/10 bg-[#141416]";

/** Violet primary CTA — add sizing, e.g. `h-10 px-4 ${primaryButton}`. */
export const primaryButton =
  "gap-2 bg-violet-600 text-sm font-semibold text-white hover:bg-violet-500";

/** Dark form field base (inputs, textareas, select triggers). */
export const darkField =
  "border-white/10 bg-[#141416] text-white placeholder:text-zinc-500 focus-visible:border-white/20 focus-visible:ring-white/10";

/** Dark form field with the standard control height. */
export const darkInput = `h-11 ${darkField}`;

/** Label above a form field. */
export const fieldLabel = "text-sm font-medium text-zinc-300";

/** Table header cell — compact padding (job listings table). */
export const tableHeaderCell =
  "px-3 py-3 text-xs font-medium tracking-wider text-zinc-500 uppercase";

/** Table header cell — wide padding + left alignment (dashboard tables). */
export const tableHeader =
  "px-6 py-3 text-left text-xs font-medium tracking-wider text-zinc-500 uppercase";

/** Table body row (job listings / dashboard tables share the same surface). */
export const tableRow = "bg-[#121214]";

/** Table body cell — dashboard tables (wide padding). */
export const tableCell = "px-6 py-4";

/** Table body cell — compact job listings table. */
export const tableCellCompact = "px-3 py-3.5";

/** Neutral pill/tag used for job types, plans and inline statuses. */
export const tag = "inline-flex items-center rounded-md px-2.5 py-1 text-xs";

/** Page body of a dashboard panel (below the top bar). */
export const dashboardBody = "flex-1 space-y-6 px-6 py-6";

/** Grid that lays out the StatCard metrics row. */
export const statGrid = "grid gap-4 sm:grid-cols-2 xl:grid-cols-4";

/** "View all" style link at the end of a section header. */
export const sectionLink = "text-sm text-zinc-400 transition-colors hover:text-white";

/** Search field shown inside the dashboard top bar (leading icon + pl-9). */
export const topbarSearchInput = `h-10 pl-9 text-sm ${darkField}`;

/** Icon button in the dashboard top bar (notifications, messages, help). */
export const topbarIconButton =
  "relative text-zinc-400 transition-colors hover:text-white";

/** A card section on a form page — add a heading, e.g. `${formSection}`. */
export const formSection = `${card} mt-6 p-6 space-y-5`;

/** Outer shell of the sign-in / sign-up pages. */
export const authCard =
  "w-full max-w-md rounded-2xl border border-white/10 bg-zinc-900 p-8 text-white shadow-xl";

/** Native text input inside the auth cards. */
export const authInput =
  "w-full rounded-lg border border-white/15 bg-zinc-950 px-3 py-2.5 text-white outline-none focus:border-indigo-400";

/** Submit button on the auth cards. */
export const authSubmitButton =
  "w-full rounded-lg bg-indigo-600 px-4 py-2.5 font-medium text-white transition-colors hover:bg-indigo-500";
