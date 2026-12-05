import { useQuery } from '@tanstack/react-query';
import useAuth from './useAuth';
import { secureApi } from '../api/client';
import { useLive } from '../api/socket';

// unread message counts, keyed by application id
const useUnreadMessages = () => {
    const { user } = useAuth();
    const live = useLive();
    const { data = [] } = useQuery({
        queryKey: ['unread-messages', user?.email],
        queryFn: async () => (await secureApi.get('/messages/unread')).data,
        enabled: !!user?.role && !user.needsVerification,
        refetchInterval: live ? 120000 : 15000,
        retry: false,
    });
    return Object.fromEntries(data.map(entry => [entry.name, entry.count]));
};

export default useUnreadMessages;
