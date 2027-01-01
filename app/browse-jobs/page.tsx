import React from 'react';

const page = async ({searchParams}:{searchParams: Promise<{[key: string]: string | string[]| undefined}> }) => {
    const search = await searchParams;

    console.log("Search Params:",search);
    return (
        <div>
            page
        </div>
    );
};

export default page;
//?job-type=full-time&location=remote&salary=100000