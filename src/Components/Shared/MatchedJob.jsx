import JobCard from '../Pages/JobCard';

const MatchedJob = ({ entry }) => (
    <div className="flex flex-col">
        <p className="mt-4 -mb-4 text-sm">
            <span className="badge badge-success mr-2">{entry.percent}% skill match</span>
            {entry.matched.join(', ')}
        </p>
        <JobCard job={entry.job} />
    </div>
);

export default MatchedJob;
