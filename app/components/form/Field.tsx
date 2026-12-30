import type { ComponentProps, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "cn";
import { darkInput, fieldLabel, formSection } from "@/lib/styles";

type FieldProps = {
  /** Visible label text (rendered before the control). */
  label: string;
  /** Adds the red "*" marker after the label. */
  required?: boolean;
  htmlFor?: string;
  children: ReactNode;
  className?: string;
};

/** Label + control pair — the repeated `space-y-2` block on every form. */
export function Field({
  label,
  required,
  htmlFor,
  children,
  className,
}: FieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={htmlFor} className={fieldLabel}>
        {required ? `${label} ` : label}
        {required ? <span className="text-red-400">*</span> : null}
      </Label>
      {children}
    </div>
  );
}

type IconInputProps = {
  /** Leading glyph, absolutely positioned inside the field. */
  icon: LucideIcon;
  /** Extra classes for the relative wrapper (e.g. "flex-1"). */
  wrapperClassName?: string;
} & Omit<ComponentProps<typeof Input>, "className"> & {
    className?: string;
  };

/** Dark input with a leading icon (company, location, date fields). */
export function IconInput({
  icon: Icon,
  wrapperClassName,
  className,
  ...inputProps
}: IconInputProps) {
  return (
    <div className={cn("relative", wrapperClassName)}>
      <Icon
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500"
        aria-hidden="true"
      />
      <Input className={cn(darkInput, "pl-9", className)} {...inputProps} />
    </div>
  );
}

type PrefixInputProps = {
  /** Static text in front of the value, e.g. "€". */
  prefix: ReactNode;
  wrapperClassName?: string;
} & Omit<ComponentProps<typeof Input>, "className"> & {
    className?: string;
  };

/** Dark input with a static text prefix (min/max salary fields). */
export function PrefixInput({
  prefix,
  wrapperClassName,
  className,
  ...inputProps
}: PrefixInputProps) {
  return (
    <div className={cn("relative", wrapperClassName)}>
      <span
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
        aria-hidden="true"
      >
        {prefix}
      </span>
      <Input className={cn(darkInput, "pl-7", className)} {...inputProps} />
    </div>
  );
}

type FormSectionProps = {
  /** e.g. "1. Basic Information" — the number is part of the title. */
  title: ReactNode;
  children: ReactNode;
  className?: string;
};

/** Numbered card section on the New Job form. */
export function FormSection({ title, children, className }: FormSectionProps) {
  return (
    <section className={cn(formSection, className)}>
      <h2 className="flex items-center gap-2.5 text-base font-semibold text-white">
        <span className="size-2 rounded-full bg-blue-500" aria-hidden="true" />
        {title}
      </h2>
      {children}
    </section>
  );
}
