import Swal from 'sweetalert2';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from '../../utils/format';
import JobForm from './JobForm';
import { waitingApproval } from '../../utils/approval';

const AddJob = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();

    const handleAddJob = async (values) => {
        try {
            await axiosSecure.post('/jobs', values);
            queryClient.invalidateQueries({ queryKey: ['/jobs'] });
            Swal.fire(toast('success', 'Job Has Been Added'));
            navigate('/dashboard/myPostedJobs');
        } catch (error) {
            Swal.fire(toast('error', error.response?.data?.message || 'Could not add the job'));
        }
    };

    // what the recruiter saved in the profile is filled in already
    const start = { company: user.profile?.company, hr_name: user.displayName };

    // the notice above the page explains why
    if (waitingApproval(user)) return <p className="text-center my-16">Posting jobs opens after your account is approved.</p>;

    return (
        <div>
            <h1 className="text-center mt-6 text-3xl font-bold">Add a New Job</h1>
            <JobForm job={start} hrEmail={user.email} submitLabel="Submit" onSubmit={handleAddJob} />
        </div>
    );
};

export default AddJob;
