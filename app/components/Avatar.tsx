import { cn } from "cn";

type AvatarProps = {
  name: string;
  src?: string | null;
  className?: string;
};

/** Round avatar: uses the account image when there is one, else initials. */
export function Avatar({ name, src, className }: AvatarProps) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- OAuth avatars are remote URLs we don't control
      <img
        src={src}
        alt={name}
        className={cn("size-8 shrink-0 rounded-full object-cover", className)}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-[11px] font-semibold text-white",
        className,
      )}
    >
      {initials}
    </span>
  );
}
