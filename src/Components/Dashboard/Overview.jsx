import { useQuery } from '@tanstack/react-query';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import ListState from '../Shared/ListState';
import { BarList, DailyColumns } from './Charts';
import RecruiterOverview from './RecruiterOverview';
import Tile from './Tile';

const AdminOverview = () => {
    const axiosSecure = useAxiosSecure();
    const { data, isPending, isError } = useQuery({
        queryKey: ['admin-stats'],
        queryFn: async () => (await axiosSecure.get('/admin/stats')).data,
        refetchOnMount: 'always',
    });

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Overview</h1>
            <ListState isPending={isPending} isError={isError} />
            {data && (
                <div className="space-y-4">
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                        <Tile label="Users" value={data.totals.users} note={`${data.totals.candidates} candidates, ${data.totals.recruiters} recruiters`} to="/dashboard/all-users" />
                        <Tile label="Jobs" value={data.totals.jobs} note={`${data.totals.openJobs} open`} to="/dashboard/manage-jobs" />
                        <Tile label="Applications" value={data.totals.applications} />
                        <Tile label="Recruiters waiting" value={data.waiting.recruiters} note={data.waiting.recruiters ? 'Needs your decision' : 'Nothing to do'} to="/dashboard/recruiters" />
                        <Tile label="Job reports" value={data.waiting.reports} note={data.waiting.reports ? 'Needs your attention' : 'Nothing to do'} to="/dashboard/reports" />
                    </div>
                    <DailyColumns title="Applications in the last 14 days" days={data.daily} />
                    <div className="grid xl:grid-cols-2 gap-4">
                        <BarList title="Jobs by field" rows={data.byCategory} emptyText="No jobs yet." />
                        <BarList title="Applications by status" rows={data.byStatus} emptyText="No applications yet." />
                        <BarList title="Most applied jobs" rows={data.topJobs} emptyText="No applications yet." />
                    </div>
                </div>
            )}
        </div>
    );
};

// admins see the whole site, recruiters their own jobs
const Overview = () => (useAuth().user.role === 'Admin' ? <AdminOverview /> : <RecruiterOverview />);

export default Overview;
