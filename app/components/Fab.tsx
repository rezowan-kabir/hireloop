import Link from "next/link";
import { Plus } from "lucide-react";

/** Floating quick-action button (bottom right of the dashboard panel). */
export function Fab({ href }: { href: string }) {
  return (
    <Link
      href={href}
      aria-label="Quick action"
      className="fixed right-6 bottom-6 z-30 flex size-14 items-center justify-center rounded-full bg-white text-black shadow-lg transition-colors hover:bg-white/90"
    >
      <Plus className="size-6" />
    </Link>
  );
}
