import useAuth from './useAuth';
import useList from './useList';
import useMyApplications from './useMyApplications';
import { recommend } from '../utils/match';

const useRecommended = () => {
    const { user } = useAuth();
    const { data: jobs, isPending, isError } = useList('/jobs');
    const { data: applications = [] } = useMyApplications();
    const skills = user?.role === 'Candidate' ? user.profile?.skills || '' : '';

    return { skills, isPending, isError, list: recommend(jobs, skills, new Set(applications.map(a => a.jobId))) };
};

export default useRecommended;
