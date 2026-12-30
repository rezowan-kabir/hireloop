"use client";

import { authClient } from "@/lib/auth-client";
import { ROLES, ROLE_LABELS, type Role } from "@/lib/roles";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import { AuthField, AuthPanel } from "@/app/components/auth/AuthPanel";

export default function SignUpPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const role: Role =
      formData.get("role") === "recruiter" ? "recruiter" : "seeker";

    try {
      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
        role,
      });

      if (error) {
        setErrorMessage(
          error.message ?? "Unable to create your account. Please try again.",
        );
        return;
      }

      router.replace("/");
      router.refresh();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to create your account. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthPanel
      title="Create your account"
      description="Join HireLoop and start finding your dream job."
      error={errorMessage}
      submitting={isSubmitting}
      submitLabel="Create Account"
      submittingLabel="Creating account..."
      onSubmit={handleSubmit}
      footer={
        <>
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-medium text-indigo-400 transition-colors hover:text-indigo-300"
          >
            Sign in
          </Link>
        </>
      }
    >
      <AuthField
        label="Name"
        type="text"
        name="name"
        autoComplete="name"
        required
      />
      <AuthField
        label="Email"
        type="email"
        name="email"
        autoComplete="email"
        required
      />
      <AuthField
        label="Password"
        type="password"
        name="password"
        autoComplete="new-password"
        minLength={8}
        required
      />

      <fieldset className="space-y-2 text-sm font-medium">
        <legend>I am a...</legend>
        <div className="grid grid-cols-3 gap-2">
          {ROLES.filter((role) => role !== "admin").map((role) => (
            <label
              key={role}
              className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/15 bg-zinc-950 px-3 py-2.5 text-center font-normal text-white transition-colors has-[:checked]:border-indigo-400 has-[:checked]:bg-indigo-600/20"
            >
              <input
                type="radio"
                name="role"
                value={role}
                defaultChecked={role === "seeker"}
                disabled={isSubmitting}
                className="size-3.5 accent-indigo-500"
              />
              {ROLE_LABELS[role]}
            </label>
          ))}
        </div>
      </fieldset>
    </AuthPanel>
  );
}
