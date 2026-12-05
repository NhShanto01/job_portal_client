import { useQuery, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useAuth from './useAuth';
import { secureApi } from '../api/client';
import { toast } from '../utils/format';

// the candidate's bookmarks; stays idle for everyone else
const useSavedJobs = () => {
    const { user } = useAuth();
    const queryClient = useQueryClient();
    const canSave = user?.role === 'Candidate' && !user.needsVerification;
    const key = ['saved-jobs', user?.email];
    const query = useQuery({
        queryKey: key,
        queryFn: async () => (await secureApi.get('/saved-jobs')).data,
        enabled: canSave,
        retry: false,
    });
    const isSaved = (id) => !!query.data?.some(job => job._id === id);

    const toggle = async (id) => {
        try {
            await secureApi[isSaved(id) ? 'delete' : 'put'](`/saved-jobs/${id}`);
            await queryClient.invalidateQueries({ queryKey: key });
        } catch (error) {
            Swal.fire(toast('error', error.response?.data?.message || 'Could not update saved jobs'));
        }
    };

    return { ...query, canSave, isSaved, toggle };
};

export default useSavedJobs;
