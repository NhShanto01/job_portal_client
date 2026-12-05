import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { toast } from '../../utils/format';
import ListState from '../Shared/ListState';
import JobForm from './JobForm';
import { waitingApproval } from '../../utils/approval';

const EditJob = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();
    const { data: job, isPending, isError } = useQuery({
        queryKey: ['edit-job', id],
        // signed in, the reply includes the owner's email
        queryFn: async () => (await axiosSecure.get(`/jobs/${id}`)).data,
        // always edit the latest copy, and do not replace it while the user is typing
        gcTime: 0,
        refetchOnWindowFocus: false,
        retry: 1,
    });

    const handleSave = async (values) => {
        try {
            await axiosSecure.put(`/jobs/${id}`, values);
            queryClient.invalidateQueries({ queryKey: ['/jobs'] });
            Swal.fire(toast('success', 'Job Has Been Updated'));
            navigate('/dashboard/myPostedJobs');
        } catch (error) {
            Swal.fire(toast('error', error.response?.data?.message || 'Could not update the job'));
        }
    };

    if (waitingApproval(user)) return <p className="text-center my-16">Editing jobs opens after your account is approved.</p>;

    return (
        <div>
            <Link to="/dashboard/myPostedJobs" className="link">← My Posted Jobs</Link>
            <h1 className="text-center text-3xl font-bold">Edit Job</h1>
            <ListState isPending={isPending} isError={isError} />
            {job && (job.hr_email === user.email
                ? <JobForm key={job._id} job={job} hrEmail={user.email} submitLabel="Save changes" onSubmit={handleSave} />
                : <p className="text-center text-error my-16">You can only edit your own jobs.</p>)}
        </div>
    );
};

export default EditJob;
