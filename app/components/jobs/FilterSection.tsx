import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { formatCount } from "@/lib/format";

type FilterSectionProps = {
  /** Group heading, e.g. "Job Type". */
  title: string;
  /** FilterCheckbox rows (or any filter control). */
  children: ReactNode;
};

/** Titled block inside the Filters sidebar. */
export function FilterSection({ title, children }: FilterSectionProps) {
  return (
    <section>
      <h3 className="mb-3 text-sm font-semibold text-white">{title}</h3>
      <div className="space-y-2.5">{children}</div>
    </section>
  );
}

type FilterCheckboxProps = {
  label: string;
  checked: boolean;
  /** Called on toggle — the caller decides what a change should do. */
  onChange: () => void;
  /** Optional number of matching jobs shown right-aligned (e.g. "1.2k"). */
  count?: number;
};

/** Checkbox row with label + optional count — one row inside a FilterSection. */
export function FilterCheckbox({
  label,
  checked,
  onChange,
  count,
}: FilterCheckboxProps) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-zinc-400 transition-colors hover:text-white">
      <span className="relative inline-flex shrink-0">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="peer size-4 appearance-none rounded border border-white/20 bg-[#141416] checked:border-white checked:bg-white"
        />
        {/* Check mark drawn over the box only while the input is checked. */}
        <Check
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 text-black opacity-0 peer-checked:opacity-100"
        />
      </span>
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {count !== undefined ? (
        <span className="text-xs text-zinc-600">{formatCount(count)}</span>
      ) : null}
    </label>
  );
}
