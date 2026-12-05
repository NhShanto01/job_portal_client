import useSavedJobs from '../../Hooks/useSavedJobs';
import JobCard from '../Pages/JobCard';
import ListState from '../Shared/ListState';

const SavedJobs = () => {
    const { data: jobs = [], isLoading, isError } = useSavedJobs();

    return (
        <div>
            <h1 className="text-2xl font-bold mb-2">Saved Jobs - {jobs.length}</h1>
            <ListState isPending={isLoading} isError={isError} isEmpty={!jobs.length} emptyText="You have not saved any jobs yet. Use the Save button on a job." />
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 px-2">
                {jobs.map(job => <JobCard key={job._id} job={job} />)}
            </div>
        </div>
    );
};

export default SavedJobs;
