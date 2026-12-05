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
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { createJob } from "@/lib/actions/jobs";
import { toast } from "@/components/ui/toast";
/** One flat object holds the whole form — nothing else. */
export type NewJobForm = {
  jobTitle: string;
  companyName: string;
  jobCategory: string;
  jobType: string;
  remoteWork: boolean;
  jobLocation: string;
  deadline: string;
  minSalary: string;
  maxSalary: string;
  frequency: string;
  responsibilities: string;
  qualifications: string;
};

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

const jobTypes = ["Full-time", "Part-time", "Contract", "Internship"];

const card =
  "rounded-xl border border-white/10 bg-[#121214] p-6 space-y-5";
const fieldLabel = "text-sm font-medium text-zinc-300";
const darkInput =
  "h-11 border-white/10 bg-[#141416] text-white placeholder:text-zinc-500 focus-visible:border-white/20 focus-visible:ring-white/10";

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-2.5 text-base font-semibold text-white">
      <span className="size-2 rounded-full bg-blue-500" aria-hidden="true" />
      {children}
    </h2>
  );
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
    if(result.insertedId) {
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
        <Button
          type="submit"
          className="h-11 gap-2 bg-violet-600 px-5 text-sm font-semibold text-white hover:bg-violet-500"
        >
          Publish Job
          <ArrowRight className="size-4" />
        </Button>
      </div>

      {/* 1. Basic Information */}
      <section className={`${card} mt-6`}>
        <SectionHeading>1. Basic Information</SectionHeading>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="jobTitle" className={fieldLabel}>
              Job Title <span className="text-red-400">*</span>
            </Label>
            <Input
              id="jobTitle"
              required
              placeholder="e.g. Senior Product Designer"
              className={darkInput}
              value={form.jobTitle}
              onChange={(e) => update("jobTitle", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="companyName" className={fieldLabel}>
              Company Name <span className="text-red-400">*</span>
            </Label>
            <div className="relative">
              <Building2
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500"
                aria-hidden="true"
              />
              <Input
                id="companyName"
                required
                placeholder="e.g. TechFlow Inc."
                className={`${darkInput} pl-9`}
                value={form.companyName}
                onChange={(e) => update("companyName", e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className={fieldLabel}>
              Job Category <span className="text-red-400">*</span>
            </Label>
            <Select
              value={form.jobCategory || null}
              onValueChange={(value) => update("jobCategory", value ?? "")}
            >
              <SelectTrigger className="h-11 w-full border-white/10 bg-[#141416] text-white focus-visible:border-white/20 focus-visible:ring-white/10">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="design">Design</SelectItem>
                <SelectItem value="engineering">Engineering</SelectItem>
                <SelectItem value="product">Product</SelectItem>
                <SelectItem value="marketing">Marketing</SelectItem>
                <SelectItem value="sales">Sales</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className={fieldLabel}>
              Job Type <span className="text-red-400">*</span>
            </Label>
            <div className="grid grid-cols-4 gap-2">
              {jobTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => update("jobType", type)}
                  className={`h-11 rounded-lg border text-xs font-medium transition-colors sm:text-sm ${
                    form.jobType === type
                      ? "border-violet-500 bg-violet-600 text-white"
                      : "border-white/10 bg-[#141416] text-zinc-400 hover:text-white"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Location, Compensation & Timeline */}
      <section className={`${card} mt-6`}>
        <SectionHeading>2. Location, Compensation &amp; Timeline</SectionHeading>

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
          <div className="space-y-2">
            <Label htmlFor="jobLocation" className={fieldLabel}>
              Job Location <span className="text-red-400">*</span>
            </Label>
            <div className="relative">
              <MapPin
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500"
                aria-hidden="true"
              />
              <Input
                id="jobLocation"
                required
                placeholder="e.g. Berlin, Germany"
                className={`${darkInput} pl-9`}
                value={form.jobLocation}
                onChange={(e) => update("jobLocation", e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="deadline" className={fieldLabel}>
              Application Deadline
            </Label>
            <div className="relative">
              <CalendarDays
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500"
                aria-hidden="true"
              />
              <Input
                id="deadline"
                type="date"
                className={`${darkInput} pl-9 [color-scheme:dark]`}
                value={form.deadline}
                onChange={(e) => update("deadline", e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className={fieldLabel}>Salary Range</Label>
            <div className="flex items-center gap-3">
              <div className="relative flex-1">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">
                  €
                </span>
                <Input
                  type="number"
                  min={0}
                  placeholder="Min"
                  aria-label="Minimum salary"
                  className={`${darkInput} pl-7`}
                  value={form.minSalary}
                  onChange={(e) => update("minSalary", e.target.value)}
                />
              </div>
              <span className="text-zinc-500">—</span>
              <div className="relative flex-1">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">
                  €
                </span>
                <Input
                  type="number"
                  min={0}
                  placeholder="Max"
                  aria-label="Maximum salary"
                  className={`${darkInput} pl-7`}
                  value={form.maxSalary}
                  onChange={(e) => update("maxSalary", e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label className={fieldLabel}>Frequency</Label>
            <Select
              value={form.frequency}
              onValueChange={(value) => update("frequency", value ?? "")}
            >
              <SelectTrigger className="h-11 w-full border-white/10 bg-[#141416] text-white focus-visible:border-white/20 focus-visible:ring-white/10">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="per hour">per hour</SelectItem>
                <SelectItem value="per day">per day</SelectItem>
                <SelectItem value="per month">per month</SelectItem>
                <SelectItem value="per year">per year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* 3. Responsibilities & Requirements */}
      <section className={`${card} mt-6`}>
        <SectionHeading>3. Responsibilities &amp; Requirements</SectionHeading>

        <div className="space-y-2">
          <Label htmlFor="responsibilities" className={fieldLabel}>
            Key Responsibilities <span className="text-red-400">*</span>
          </Label>
          <Textarea
            id="responsibilities"
            required
            rows={5}
            placeholder="Describe the main duties and outcomes for this role..."
            className="border-white/10 bg-[#141416] text-white placeholder:text-zinc-500 focus-visible:border-white/20 focus-visible:ring-white/10"
            value={form.responsibilities}
            onChange={(e) => update("responsibilities", e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="qualifications" className={fieldLabel}>
            Qualifications &amp; Requirements{" "}
            <span className="text-red-400">*</span>
          </Label>
          <Textarea
            id="qualifications"
            required
            rows={5}
            placeholder={"• Minimum years of experience\n• Degree or certification\n• Required skills and tools"}
            className="border-white/10 bg-[#141416] text-white placeholder:text-zinc-500 focus-visible:border-white/20 focus-visible:ring-white/10"
            value={form.qualifications}
            onChange={(e) => update("qualifications", e.target.value)}
          />
        </div>
      </section>
    </form>
  );
}
