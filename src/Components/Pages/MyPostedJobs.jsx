import { useQuery, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import { toast } from '../../utils/format';
import { isClosed, isFull, limitOf } from '../../utils/deadline';
import { Link } from 'react-router-dom';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import ListState from '../Shared/ListState';
import Deadline from '../Shared/Deadline';
import useDeleteJob from '../../Hooks/useDeleteJob';
import { FaEdit, FaTrash } from 'react-icons/fa';

const MyPostedJobs = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const deleteJob = useDeleteJob();
    const queryClient = useQueryClient();

    const setClosed = async (job, closed) => {
        try {
            await axiosSecure.patch(`/jobs/${job._id}/closed`, { closed });
            queryClient.invalidateQueries({ queryKey: ['/jobs'] });
            await queryClient.invalidateQueries({ queryKey: ['my-jobs'] });
            Swal.fire(toast('success', closed ? 'Job closed' : 'Job reopened'));
        } catch (error) {
            Swal.fire(toast('error', error.response?.data?.message || 'Could not change the job'));
        }
    };
    const { data: jobs = [], isPending, isError } = useQuery({
        queryKey: ['my-jobs', user.email],
        queryFn: async () => (await axiosSecure.get('/my-jobs')).data,
        refetchOnMount: 'always',
    });

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">My Posted Jobs - {jobs.length}</h1>
            <ListState isPending={isPending} isError={isError} isEmpty={!jobs.length} emptyText="You have not posted any jobs yet." />
            <div className="overflow-x-auto">
                <table className="table">
                    <thead>
                        <tr><th></th><th>Job Title</th><th>Deadline</th><th>Applicants Count</th><th>View Applicants</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                        {jobs.map((job, index) => (
                            <tr key={job._id}>
                                <th>{index + 1}</th>
                                <td>{job.title}</td>
                                <td><Deadline date={job.applicationDeadline} closed={job.closed} /></td>
                                <td className="whitespace-nowrap">
                                    {job.applicantsCount || 0} / {limitOf(job)}
                                    {isFull(job) && <span className="badge badge-warning badge-sm ml-2">Full</span>}
                                </td>
                                <td><Link to={`/viewApplicants/${job._id}`} className="btn btn-link">View Applicants</Link></td>
                                <td>
                                    <div className="flex gap-2">
                                        {isClosed(job.applicationDeadline) ? (
                                            <span className="btn btn-sm btn-disabled" title="The deadline has passed. Edit it to reopen.">Expired</span>
                                        ) : (
                                            <button className="btn btn-sm" onClick={() => setClosed(job, !job.closed)}>{job.closed ? 'Reopen' : 'Close'}</button>
                                        )}
                                        <Link to={`/dashboard/editJob/${job._id}`} className="btn btn-sm btn-outline"><FaEdit /> Edit</Link>
                                        <button className="btn btn-sm btn-error btn-outline" onClick={() => deleteJob(job)}><FaTrash /> Delete</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyPostedJobs;
