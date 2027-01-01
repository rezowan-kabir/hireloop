import { getJobs } from '@/lib/api/jobs';
import React from 'react';


const page = async ({searchParams}:{searchParams: Promise<{[key: string]: string | string[]| undefined}> }) => {
    const search = await searchParams;
    const urlSearch = new URLSearchParams(search as Record<string, string>);
    const query =  urlSearch.toString();

    console.log("Search Params:", query);

    const jobs = await getJobs(query);

    return (
        <div>
            <h1>Browse Jobs</h1>
            <ul>
                {jobs.map((job) => (
                    <li key={job.id}>
                        <h2>{job.jobTitle}</h2>
                        <p>{job.companyName}</p>
                        <p>{job.jobLocation}</p>
                    </li>
                ))}
            </ul>   
        </div>
    );
};

export default page;
//?job-type=full-time&location=remote&salary=100000

// browse-jobs?job-type=full-time&location=remote&salary=100000

// localhost:3000/browse-jobs?job-type=part-time