import { Link } from 'react-router-dom';
import useRecommended from '../../Hooks/useRecommended';
import MatchedJob from '../Shared/MatchedJob';

// on the home page, only when there is something to show
const RecommendedStrip = () => {
    const { list } = useRecommended();
    if (!list.length) return null;

    return (
        <section className="my-8">
            <h2 className="text-3xl font-bold text-center">Recommended for you</h2>
            <p className="text-center text-gray-500">Based on the skills in your profile</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {list.slice(0, 3).map(entry => <MatchedJob key={entry.job._id} entry={entry} />)}
            </div>
            <p className="text-center"><Link to="/dashboard/recommended" className="link link-primary">See all recommendations</Link></p>
        </section>
    );
};

export default RecommendedStrip;
