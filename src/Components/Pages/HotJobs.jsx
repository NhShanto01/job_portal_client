import { Link } from 'react-router-dom';
import JobCard from './JobCard';
import Categories from './Categories';
import ListState from '../Shared/ListState';
import useList from '../../Hooks/useList';
import { isClosed } from '../../utils/deadline';

const HotJobs = () => {
    const { data: allJobs, isPending, isError } = useList('/jobs');
    const jobs = allJobs.filter(job => !isClosed(job.applicationDeadline));

    return (
        <div>
            <div className='text-center my-8'>
                <h1 className='text-3xl font-bold'>Jobs of the day</h1>
                <p className='text-gray-500 font-bold'>Explore the latest job opportunities</p>
            </div>

            <Categories />
            <ListState isPending={isPending} isError={isError} isEmpty={!jobs.length} emptyText="No jobs posted yet." />
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7'>
                {jobs.slice(0, 6).map(job => <JobCard key={job._id} job={job} />)}
            </div>

            <div className="text-center mt-6">
                <Link to="/all-jobs" className="inline-block px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                    See All Jobs
                </Link>
            </div>
        </div>
    );
};

export default HotJobs;
