import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import ListState from '../Shared/ListState';
import { BarList, DailyColumns } from './Charts';
import Tile from './Tile';

const RecruiterOverview = () => {
    const axiosSecure = useAxiosSecure();
    const { data, isPending, isError } = useQuery({
        queryKey: ['recruiter-stats'],
        queryFn: async () => (await axiosSecure.get('/recruiter/stats')).data,
        refetchOnMount: 'always',
    });

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Overview</h1>
            <ListState isPending={isPending} isError={isError} />
            {data && (
                <div className="space-y-4">
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                        <Tile label="My jobs" value={data.totals.jobs} note={`${data.totals.openJobs} open`} to="/dashboard/myPostedJobs" />
                        <Tile label="Applications" value={data.totals.applications} />
                        <Tile label="New to review" value={data.totals.unreviewed} note={data.totals.unreviewed ? 'Waiting for you' : 'Nothing to do'} />
                        <Tile label="Upcoming interviews" value={data.totals.interviews} />
                        <Tile label="Hired" value={data.totals.hired} />
                        <Tile label="Unread messages" value={data.totals.unreadMessages} note={data.totals.unreadMessages ? 'Open the applicant list to reply' : ''} />
                    </div>

                    <section className="card bg-base-100 border border-base-300 p-4">
                        <h2 className="font-bold mb-2">Waiting for review</h2>
                        {!data.toReview.length && <p className="text-sm text-gray-500">No new applications.</p>}
                        <ul>
                            {data.toReview.map(job => (
                                <li key={job.jobId} className="border-b border-base-200 last:border-0">
                                    <Link to={`/viewApplicants/${job.jobId}`} className="flex justify-between items-center gap-3 py-2 text-sm hover:underline">
                                        <span className="min-w-0 break-words">{job.title} ({job.company})</span>
                                        <span className="badge badge-info whitespace-nowrap">{job.count} new</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <DailyColumns title="Applications in the last 14 days" days={data.daily} />
                    <div className="grid xl:grid-cols-2 gap-4">
                        <BarList title="Applications by status" rows={data.byStatus} emptyText="No applications yet." />
                        <BarList title="Most applied jobs" rows={data.topJobs} emptyText="No applications yet." />
                    </div>
                </div>
            )}
        </div>
    );
};

export default RecruiterOverview;
