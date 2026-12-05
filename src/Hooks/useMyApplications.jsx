import { useQuery } from '@tanstack/react-query';
import useAuth from './useAuth';
import useAxiosSecure from './useAxiosSecure';

// the signed-in candidate's applications; stays idle for other roles
const useMyApplications = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();

    return useQuery({
        queryKey: ['my-applications', user?.email],
        queryFn: async () => (await axiosSecure.get('/job-application', { params: { email: user.email } })).data,
        enabled: user?.role === 'Candidate' && !user.needsVerification,
        retry: false,
        refetchOnMount: 'always',
    });
};

export default useMyApplications;
