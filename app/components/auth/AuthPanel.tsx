import type { ComponentProps, FormEvent, ReactNode } from "react";
import { cn } from "cn";
import { authCard, authInput, authSubmitButton } from "@/lib/styles";

type AuthPanelProps = {
  title: string;
  description: string;
  /** Error line rendered at the top of the form (null hides it). */
  error?: string | null;
  submitting?: boolean;
  submitLabel: string;
  /** Label shown on the button while the request is in flight. */
  submittingLabel: string;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  /** Extra fields / fieldsets rendered above the submit button. */
  children?: ReactNode;
  /** Trailing line under the form (the "Already have an account?" link). */
  footer: ReactNode;
};

/** Sign-in / sign-up shell: centred card, heading, form and footer link. */
export function AuthPanel({
  title,
  description,
  error,
  submitting = false,
  submitLabel,
  submittingLabel,
  onSubmit,
  children,
  footer,
}: AuthPanelProps) {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16">
      <section className={authCard}>
        <h1 className="text-2xl font-semibold">{title}</h1>
        <p className="mt-1 text-sm text-zinc-400">{description}</p>

        <form className="mt-8 space-y-5" onSubmit={onSubmit}>
          {error ? (
            <p className="text-sm text-red-400" role="alert">
              {error}
            </p>
          ) : null}

          {children}

          <button type="submit" disabled={submitting} className={authSubmitButton}>
            {submitting ? submittingLabel : submitLabel}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-zinc-400">{footer}</p>
      </section>
    </main>
  );
}

type AuthFieldProps = { label: string } & Omit<
  ComponentProps<"input">,
  "className"
> & {
    className?: string;
  };

/** Labelled native input used inside AuthPanel (email, password, name). */
export function AuthField({ label, className, ...inputProps }: AuthFieldProps) {
  return (
    <label
      className={cn("block space-y-2 text-sm font-medium", className)}
    >
      {label}
      <input className={authInput} {...inputProps} />
    </label>
  );
}
