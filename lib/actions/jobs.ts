export type { NewJobForm } from "@/lib/types/job";

import type { NewJobForm } from "@/lib/types/job";
import { BASE_URL } from "@/lib/api/client";

export async function createJob(data: NewJobForm) {
  const response = await fetch(`${BASE_URL}/jobs`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return response.json();
}