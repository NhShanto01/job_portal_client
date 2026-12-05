import { useQuery } from '@tanstack/react-query';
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
                                <td><Deadline date={job.applicationDeadline} /></td>
                                <td>{job.applicantsCount || 0}</td>
                                <td><Link to={`/viewApplicants/${job._id}`} className="btn btn-link">View Applicants</Link></td>
                                <td>
                                    <div className="flex gap-2">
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
