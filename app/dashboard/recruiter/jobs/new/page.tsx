"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  Globe,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "cn";
import { createJob } from "@/lib/actions/jobs";
import { toast } from "@/components/ui/toast";
import { darkField, darkInput, primaryButton } from "@/lib/styles";
import {
  Field,
  FormSection,
  IconInput,
  PrefixInput,
} from "@/app/components/form/Field";
import {
  JOB_CATEGORIES,
  JOB_FREQUENCIES,
  JOB_TYPES,
} from "@/lib/types/job";

/** Re-exported for backwards compatibility — the canonical type lives in
 *  @/lib/types/job. */
export type { NewJobForm } from "@/lib/actions/jobs";
import type { NewJobForm } from "@/lib/actions/jobs";

const initialForm: NewJobForm = {
  jobTitle: "",
  companyName: "",
  jobCategory: "",
  jobType: "Full-time",
  remoteWork: false,
  jobLocation: "",
  deadline: "",
  minSalary: "",
  maxSalary: "",
  frequency: "per hour",
  responsibilities: "",
  qualifications: "",
};

/** "design" → "Design" (the option labels are just capitalised categories). */
function categoryLabel(category: string) {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

export default function NewJobPage() {
  const [form, setForm] = useState<NewJobForm>(initialForm);

  const router = useRouter();
  // Single setter for every field: update("jobTitle", "Senior Designer")
  function update<Key extends keyof NewJobForm>(key: Key, value: NewJobForm[Key]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // All the collected data in one object — wire to an API later.
    console.log("New job data:", form);

    const result = await createJob(form);
    if (result.insertedId) {
      console.log("Job created successfully with ID:", result.insertedId);
      toast.add({
        title: "Job created",
        description: `Your job listing has been created successfully.`,
        type: "success",
      });
      router.push("/dashboard/recruiter/jobs");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-6">
      {/* Breadcrumb */}
      <nav className="text-sm text-zinc-500">
        <Link
          href="/dashboard/recruiter/jobs"
          className="transition-colors hover:text-white"
        >
          Manage Jobs
        </Link>
        <span className="mx-2">/</span>
        <span className="text-zinc-300">Create New Listing</span>
      </nav>

      {/* Header */}
      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">
            Post a New Job
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Fill in the details below to publish a new listing.
          </p>
        </div>
        <Button type="submit" className={cn("h-11 px-5", primaryButton)}>
          Publish Job
          <ArrowRight className="size-4" />
        </Button>
      </div>

      {/* 1. Basic Information */}
      <FormSection title="1. Basic Information">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Job Title" required htmlFor="jobTitle">
            <Input
              id="jobTitle"
              required
              placeholder="e.g. Senior Product Designer"
              className={darkInput}
              value={form.jobTitle}
              onChange={(e) => update("jobTitle", e.target.value)}
            />
          </Field>

          <Field label="Company Name" required htmlFor="companyName">
            <IconInput
              id="companyName"
              icon={Building2}
              required
              placeholder="e.g. TechFlow Inc."
              value={form.companyName}
              onChange={(e) => update("companyName", e.target.value)}
            />
          </Field>

          <Field label="Job Category" required>
            <Select
              value={form.jobCategory || null}
              onValueChange={(value) => update("jobCategory", value ?? "")}
            >
              <SelectTrigger className={cn(darkInput, "w-full")}>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {JOB_CATEGORIES.map((category) => (
                  <SelectItem key={category} value={category}>
                    {categoryLabel(category)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field label="Job Type" required>
            <div className="grid grid-cols-4 gap-2">
              {JOB_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => update("jobType", type)}
                  className={cn(
                    "h-11 rounded-lg border text-xs font-medium transition-colors sm:text-sm",
                    form.jobType === type
                      ? "border-violet-500 bg-violet-600 text-white"
                      : "border-white/10 bg-[#141416] text-zinc-400 hover:text-white",
                  )}
                >
                  {type}
                </button>
              ))}
            </div>
          </Field>
        </div>
      </FormSection>

      {/* 2. Location, Compensation & Timeline */}
      <FormSection title="2. Location, Compensation &amp; Timeline">
        <div className="flex items-center gap-4 rounded-lg border border-white/10 bg-[#141416] p-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#1f1f22]">
            <Globe className="size-5 text-white" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-white">
              Remote Work Allowed
            </p>
            <p className="text-xs text-zinc-500">
              This role can be performed remotely.
            </p>
          </div>
          <Switch
            checked={form.remoteWork}
            onCheckedChange={(checked) => update("remoteWork", checked)}
            aria-label="Remote work allowed"
            className="data-checked:bg-violet-600"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Job Location" required htmlFor="jobLocation">
            <IconInput
              id="jobLocation"
              icon={MapPin}
              required
              placeholder="e.g. Berlin, Germany"
              value={form.jobLocation}
              onChange={(e) => update("jobLocation", e.target.value)}
            />
          </Field>

          <Field label="Application Deadline" htmlFor="deadline">
            <IconInput
              id="deadline"
              icon={CalendarDays}
              type="date"
              className="[color-scheme:dark]"
              value={form.deadline}
              onChange={(e) => update("deadline", e.target.value)}
            />
          </Field>

          <Field label="Salary Range">
            <div className="flex items-center gap-3">
              <PrefixInput
                type="number"
                min={0}
                prefix="€"
                wrapperClassName="flex-1"
                placeholder="Min"
                aria-label="Minimum salary"
                value={form.minSalary}
                onChange={(e) => update("minSalary", e.target.value)}
              />
              <span className="text-zinc-500">—</span>
              <PrefixInput
                type="number"
                min={0}
                prefix="€"
                wrapperClassName="flex-1"
                placeholder="Max"
                aria-label="Maximum salary"
                value={form.maxSalary}
                onChange={(e) => update("maxSalary", e.target.value)}
              />
            </div>
          </Field>

          <Field label="Frequency">
            <Select
              value={form.frequency}
              onValueChange={(value) => update("frequency", value ?? "")}
            >
              <SelectTrigger className={cn(darkInput, "w-full")}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {JOB_FREQUENCIES.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </div>
      </FormSection>

      {/* 3. Responsibilities & Requirements */}
      <FormSection title="3. Responsibilities &amp; Requirements">
        <Field
          label="Key Responsibilities"
          required
          htmlFor="responsibilities"
        >
          <Textarea
            id="responsibilities"
            required
            rows={5}
            placeholder="Describe the main duties and outcomes for this role..."
            className={darkField}
            value={form.responsibilities}
            onChange={(e) => update("responsibilities", e.target.value)}
          />
        </Field>

        <Field
          label="Qualifications & Requirements"
          required
          htmlFor="qualifications"
        >
          <Textarea
            id="qualifications"
            required
            rows={5}
            placeholder={
              "• Minimum years of experience\n• Degree or certification\n• Required skills and tools"
            }
            className={darkField}
            value={form.qualifications}
            onChange={(e) => update("qualifications", e.target.value)}
          />
        </Field>
      </FormSection>
    </form>
  );
}
