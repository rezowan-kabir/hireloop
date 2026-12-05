import {
  Briefcase,
  Bug,
  Code,
  CreditCard,
  Megaphone,
  Palette,
  Server,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { cn } from "cn";

/** jobCategory → label, accent color and icon (from the New Job form's options). */
const categoryMeta: Record<
  string,
  { label: string; text: string; tile: string; icon: LucideIcon }
> = {
  engineering: {
    label: "Engineering",
    text: "text-orange-400",
    tile: "bg-orange-500/10",
    icon: Code,
  },
  design: {
    label: "Design",
    text: "text-pink-400",
    tile: "bg-pink-500/10",
    icon: Palette,
  },
  infrastructure: {
    label: "Infrastructure",
    text: "text-sky-400",
    tile: "bg-sky-500/10",
    icon: Server,
  },
  marketing: {
    label: "Marketing",
    text: "text-violet-400",
    tile: "bg-violet-500/10",
    icon: Megaphone,
  },
  quality: {
    label: "Quality",
    text: "text-emerald-400",
    tile: "bg-emerald-500/10",
    icon: Bug,
  },
  product: {
    label: "Product",
    text: "text-blue-400",
    tile: "bg-blue-500/10",
    icon: Zap,
  },
  sales: {
    label: "Sales",
    text: "text-amber-400",
    tile: "bg-amber-500/10",
    icon: Zap,
  },
  finance: {
    label: "Finance",
    text: "text-teal-400",
    tile: "bg-teal-500/10",
    icon: CreditCard,
  },
  other: {
    label: "Other",
    text: "text-zinc-400",
    tile: "bg-white/5",
    icon: Briefcase,
  },
};

const fallbackMeta = {
  label: "Other",
  text: "text-zinc-400",
  tile: "bg-white/5",
  icon: Briefcase,
};

function metaFor(category: string) {
  return categoryMeta[category] ?? fallbackMeta;
}

/** Rounded icon tile for a job category (e.g. the code icon for Engineering). */
export function CategoryIcon({
  category,
  className,
}: {
  category: string;
  className?: string;
}) {
  const meta = metaFor(category);
  const Icon = meta.icon;
  return (
    <span
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-lg",
        meta.tile,
        className,
      )}
    >
      <Icon className={cn("size-4", meta.text)} />
    </span>
  );
}

/** Accent-colored category label under the job title. */
export function CategoryLabel({
  category,
  className,
}: {
  category: string;
  className?: string;
}) {
  const meta = metaFor(category);
  return <p className={cn("text-xs", meta.text, className)}>{meta.label}</p>;
}
