import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import useAuth from '../../Hooks/useAuth';
import ListState from '../Shared/ListState';

const MyApplications = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();

    const { data: applications = [], isPending, isError, refetch } = useQuery({
        queryKey: ['my-applications', user.email],
        queryFn: async () => (await axiosSecure.get('/job-application', { params: { email: user.email } })).data,
        retry: false,
    });

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it!',
        });
        if (!result.isConfirmed) return;
        try {
            await axiosSecure.delete(`/job-application/${id}`);
            refetch();
            Swal.fire({ title: 'Deleted!', text: 'Your application has been deleted.', icon: 'success' });
        } catch {
            Swal.fire({ title: 'Could not delete', icon: 'error' });
        }
    };

    return (
        <div>
            <h1 className="text-2xl text-center my-4">My Applications</h1>
            <ListState isPending={isPending} isError={isError} isEmpty={!applications.length} emptyText="You have not applied to any jobs yet." />
            <div className="overflow-x-auto">
                <table className="table">
                    <thead>
                        <tr><th>Company</th><th>Job</th><th>Deadline</th><th>Status</th><th></th></tr>
                    </thead>
                    <tbody>
                        {applications.map(application => (
                            <tr key={application._id}>
                                <td>
                                    <div className="flex items-center gap-3">
                                        <img src={application.company_logo} alt="" className="mask mask-squircle h-12 w-12" />
                                        <div>
                                            <div className="font-bold">{application.company}</div>
                                            <div className="text-sm opacity-50">{application.location}</div>
                                        </div>
                                    </div>
                                </td>
                                <td>{application.title || 'Job no longer available'}</td>
                                <td>{application.applicationDeadline}</td>
                                <td><span className="badge badge-outline">{application.status || 'Submitted'}</span></td>
                                <td className="whitespace-nowrap">
                                    {application.title && <Link to={`/jobs/${application.jobId}`} className="btn btn-ghost btn-xs">Details</Link>}
                                    <button className="btn btn-error btn-xs" onClick={() => handleDelete(application._id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyApplications;
