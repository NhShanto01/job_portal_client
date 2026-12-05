import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import JobCard from './JobCard';
import ListState from '../Shared/ListState';
import useList from '../../Hooks/useList';
import { minSalary } from '../../utils/format';
import { isClosed } from '../../utils/deadline';

const matches = (text, term) => String(text || '').toLowerCase().includes(term.toLowerCase());

const AllJobs = () => {
    const { data: allJobs, isPending, isError } = useList('/jobs');
    const jobs = allJobs.filter(job => !isClosed(job.applicationDeadline));
    // search values live in the address bar, so the home page can link here
    const [params, setParams] = useSearchParams();
    const [sort, setSort] = useState('none');
    const searchTerm = params.get('q') || '';
    const category = params.get('category') || 'All';
    const location = params.get('location') || '';

    const setParam = (key, value) => setParams(previous => {
        const next = new URLSearchParams(previous);
        if (value && value !== 'All') next.set(key, value);
        else next.delete(key);
        return next;
    }, { replace: true });

    const filteredJobs = jobs.filter(job =>
        (category === 'All' || job.category === category) &&
        (!location || matches(job.location, location) || matches(job.jobType, location)) &&
        (!searchTerm.trim() || [job.title, job.company, job.category, ...(job.requirements || [])]
            .some(value => matches(value, searchTerm.trim())))
    );
    if (sort !== 'none') {
        const direction = sort === 'asc' ? 1 : -1;
        filteredJobs.sort((a, b) => direction * (minSalary(a.salaryRange) - minSalary(b.salaryRange)));
    }

    const categories = [...new Set(['All', category, ...jobs.map(job => job.category)])];

    return (
        <div>
            <div className='text-center my-8'>
                <h1 className='text-4xl font-bold'>Jobs of the day</h1>
                <p className='text-gray-500 text-xl'>Explore the latest job opportunities</p>
                <p className='text-gray-500 text-xl'><span className='font-bold text-blue-600'>{filteredJobs.length}</span> Jobs are available now</p>
            </div>

            <div className='flex flex-col lg:flex-row justify-between items-center gap-4 mb-6'>
                <input
                    type='text'
                    placeholder='Search by job title, company or skill...'
                    value={searchTerm}
                    onChange={e => setParam('q', e.target.value)}
                    className='w-full max-w-md px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400'
                />
                <div>
                    <label className='mr-2 font-medium'>Category:</label>
                    <select value={category} onChange={e => setParam('category', e.target.value)} className='border px-3 py-1 rounded'>
                        {categories.map(item => <option key={item} value={item}>{item}</option>)}
                    </select>
                </div>
                <div>
                    <label className='mr-2 font-medium'>Sort:</label>
                    <select value={sort} onChange={e => setSort(e.target.value)} className='border px-3 py-1 rounded'>
                        <option value='none'>None</option>
                        <option value='asc'>Salary Low to High</option>
                        <option value='desc'>Salary High to Low</option>
                    </select>
                </div>
                {location && (
                    <button onClick={() => setParam('location', '')} className='btn btn-sm'>Location: {location} ✕</button>
                )}
            </div>
            <hr />

            <ListState isPending={isPending} isError={isError} isEmpty={!filteredJobs.length} emptyText="No jobs found." />
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7'>
                {filteredJobs.map(job => <JobCard key={job._id} job={job} />)}
            </div>
        </div>
    );
};

export default AllJobs;
