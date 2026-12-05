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

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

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


export const deleteJob = async(jobId: string): Promise<void> => {
  const response = await fetch(`${BASE_URL}/jobs/${jobId}`, {
    method: "DELETE",
  });

  return response.json()
};