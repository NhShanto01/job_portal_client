import { useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useAxiosSecure from './useAxiosSecure';
import { toast } from '../utils/format';

// asks first, then removes the job together with its applications
const useDeleteJob = () => {
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();

    return async (job) => {
        const answer = await Swal.fire({
            icon: 'warning',
            titleText: `Delete "${job.title}"?`,
            text: 'All applications and resumes for this job will be deleted too. This cannot be undone.',
            showCancelButton: true,
            confirmButtonText: 'Delete',
            confirmButtonColor: '#dc2626',
        });
        if (!answer.isConfirmed) return;
        try {
            await axiosSecure.delete(`/jobs/${job._id}`);
            queryClient.invalidateQueries({ queryKey: ['/jobs'] });
            queryClient.invalidateQueries({ queryKey: ['my-jobs'] });
            queryClient.invalidateQueries({ queryKey: ['admin-jobs'] });
            queryClient.invalidateQueries({ queryKey: ['admin-reports'] });
            Swal.fire(toast('success', 'Job deleted'));
        } catch (error) {
            Swal.fire(toast('error', error.response?.data?.message || 'Could not delete the job'));
        }
    };
};

export default useDeleteJob;
