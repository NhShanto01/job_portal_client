import { Link } from 'react-router-dom';
import useRecommended from '../../Hooks/useRecommended';
import MatchedJob from '../Shared/MatchedJob';
import ListState from '../Shared/ListState';
import JobAlerts from './JobAlerts';

const Recommended = () => {
    const { skills, list, isPending, isError } = useRecommended();

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Recommended Jobs</h1>
            <JobAlerts />
            {!skills && <p className="alert alert-info">Add skills to your <Link to="/dashboard" className="link">profile</Link> to get recommendations.</p>}
            {skills && <ListState isPending={isPending} isError={isError} isEmpty={!list.length} emptyText="No open job matches your skills right now." />}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 px-2">
                {list.map(entry => <MatchedJob key={entry.job._id} entry={entry} />)}
            </div>
        </div>
    );
};

export default Recommended;
