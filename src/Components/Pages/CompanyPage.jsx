import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { publicApi } from '../../api/client';
import ListState from '../Shared/ListState';
import JobCard from './JobCard';
import { isJobClosed } from '../../utils/deadline';

const CompanyPage = () => {
    const name = useSearchParams()[0].get('name') || '';
    const { data: company, isPending, isError } = useQuery({
        queryKey: ['company', name],
        queryFn: async () => (await publicApi.get('/company', { params: { name } })).data,
        retry: false,
    });

    if (isError) return <p className="text-center text-error my-16">This company page could not be found.</p>;
    if (isPending) return <ListState isPending />;
    const open = company.jobs.filter(job => !isJobClosed(job));

    return (
        <div className="my-8">
            <div className="card bg-base-100 border border-base-300 p-6">
                <div className="flex flex-wrap items-center gap-4">
                    {company.logo && <img src={company.logo} alt="" className="w-20 h-20 rounded-xl border object-contain" />}
                    <div>
                        <h1 className="text-3xl font-bold">{company.name}</h1>
                        {company.address && <p className="text-gray-500">{company.address}</p>}
                        {/^https?:\/\//i.test(company.website) && <a href={company.website} target="_blank" rel="noreferrer" className="link link-primary">{company.website}</a>}
                    </div>
                </div>
                <p className="mt-4 whitespace-pre-line break-words">{company.about || 'This company has not added a description yet.'}</p>
            </div>
            <h2 className="text-2xl font-bold mt-8">Open jobs - {open.length}</h2>
            {!open.length && <p className="text-gray-500 my-4">No open jobs right now.</p>}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {open.map(job => <JobCard key={job._id} job={job} />)}
            </div>
        </div>
    );
};

export default CompanyPage;
