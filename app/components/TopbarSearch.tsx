import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "cn";
import { topbarSearchInput } from "@/lib/styles";

type TopbarSearchProps = {
  placeholder: string;
  /** Defaults to `placeholder`. */
  ariaLabel?: string;
  className?: string;
};

/** Search field that sits in the dashboard top bar (icon is absolutely
 *  positioned, so the input needs `pl-9`). */
export function TopbarSearch({
  placeholder,
  ariaLabel,
  className,
}: TopbarSearchProps) {
  return (
    <div className={cn("relative w-full", className)}>
      <Search
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500"
        aria-hidden="true"
      />
      <Input
        type="search"
        placeholder={placeholder}
        aria-label={ariaLabel ?? placeholder}
        className={topbarSearchInput}
      />
    </div>
  );
}
