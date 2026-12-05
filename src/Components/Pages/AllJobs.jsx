import { useSearchParams } from 'react-router-dom';
import JobCard from './JobCard';
import ListState from '../Shared/ListState';
import Pagination from '../Shared/Pagination';
import useJobSearch from '../../Hooks/useJobSearch';
import useDebounced from '../../Hooks/useDebounced';
import { CATEGORIES, JOB_TYPES } from '../../utils/format';

const LOCATIONS = ['Dhaka', 'Chattogram', 'Sylhet', 'Remote'];
const SORTS = [['newest', 'Newest first'], ['salaryAsc', 'Salary Low to High'], ['salaryDesc', 'Salary High to Low']];
const FILTERS = ['q', 'category', 'jobType', 'location', 'minSalary'];

const AllJobs = () => {
    // search values live in the address bar, so a search can be shared and the home page can link here
    const [params, setParams] = useSearchParams();
    const value = (key) => params.get(key) || '';
    const search = Object.fromEntries([...FILTERS, 'sort', 'page'].map(key => [key, value(key)]).filter(([, v]) => v));
    const typed = useDebounced(JSON.stringify({ ...search, page: search.page || 1, limit: 9 }));
    const { jobs, total, page, pages, isPending, isError, isPlaceholderData } = useJobSearch(JSON.parse(typed));

    const setParam = (key, next) => setParams(previous => {
        const updated = new URLSearchParams(previous);
        if (next) updated.set(key, next);
        else updated.delete(key);
        // a changed search starts again at the first page
        if (key !== 'page') updated.delete('page');
        return updated;
    }, { replace: key !== 'page' });

    const goTo = (next) => {
        setParam('page', next > 1 ? String(next) : '');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const select = (key, label, all, options) => (
        <select aria-label={label} value={value(key)} onChange={e => setParam(key, e.target.value)} className="select w-full">
            {all && <option value="">{all}</option>}
            {/* a value that came from a link stays selectable */}
            {value(key) && !options.some(([v]) => v === value(key)) && <option value={value(key)}>{value(key)}</option>}
            {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
        </select>
    );
    const plain = (list) => list.map(item => [item, item]);

    return (
        <div>
            <div className='text-center my-8'>
                <h1 className='text-4xl font-bold'>Jobs of the day</h1>
                <p className='text-gray-500 text-xl'>Explore the latest job opportunities</p>
                <p className='text-gray-500 text-xl'><span className='font-bold text-blue-600'>{total}</span> Jobs are available now</p>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-3'>
                <input type='search' aria-label='Search' placeholder='Search by job title, company or skill...' className='input w-full'
                    value={value('q')} onChange={e => setParam('q', e.target.value)} />
                {select('category', 'Category', 'All categories', plain(CATEGORIES))}
                {select('jobType', 'Job type', 'All job types', plain(JOB_TYPES))}
                <input aria-label='Location' list='job-locations' placeholder='Location' className='input w-full'
                    value={value('location')} onChange={e => setParam('location', e.target.value)} />
                <datalist id='job-locations'>{LOCATIONS.map(item => <option key={item} value={item} />)}</datalist>
                <input type='number' min='0' step='1000' aria-label='Minimum salary' placeholder='Minimum salary' className='input w-full'
                    value={value('minSalary')} onChange={e => setParam('minSalary', e.target.value)} />
                {select('sort', 'Sort', '', SORTS)}
            </div>
            {FILTERS.some(value) && (
                <button className='btn btn-sm mb-3' onClick={() => setParams({}, { replace: true })}>Clear filters ✕</button>
            )}
            <hr />

            <ListState isPending={isPending} isError={isError} isEmpty={!jobs.length} emptyText="No jobs found." />
            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 ${isPlaceholderData ? 'opacity-60' : ''}`}>
                {jobs.map(job => <JobCard key={job._id} job={job} />)}
            </div>
            <Pagination page={page} pages={pages} onChange={goTo} />
        </div>
    );
};

export default AllJobs;
