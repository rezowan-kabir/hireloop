/** One flat object holds the whole job form — shared by the form page,
 *  the server action, and the API layer. */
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
