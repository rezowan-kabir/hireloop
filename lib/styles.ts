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
