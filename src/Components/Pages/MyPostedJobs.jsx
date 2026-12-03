import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import ListState from '../Shared/ListState';

const MyPostedJobs = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const { data: jobs = [], isPending, isError } = useQuery({
        queryKey: ['my-jobs', user.email],
        queryFn: async () => (await axiosSecure.get('/jobs', { params: { email: user.email } })).data,
        refetchOnMount: 'always',
    });

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">My Posted Jobs - {jobs.length}</h1>
            <ListState isPending={isPending} isError={isError} isEmpty={!jobs.length} emptyText="You have not posted any jobs yet." />
            <div className="overflow-x-auto">
                <table className="table">
                    <thead>
                        <tr><th></th><th>Job Title</th><th>Deadline</th><th>Applicants Count</th><th>View Applicants</th></tr>
                    </thead>
                    <tbody>
                        {jobs.map((job, index) => (
                            <tr key={job._id}>
                                <th>{index + 1}</th>
                                <td>{job.title}</td>
                                <td>{job.applicationDeadline}</td>
                                <td>{job.applicantsCount || 0}</td>
                                <td><Link to={`/viewApplicants/${job._id}`} className="btn btn-link">View Applicants</Link></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyPostedJobs;
