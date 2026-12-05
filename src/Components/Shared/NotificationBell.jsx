import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { FaBell } from 'react-icons/fa';
import useAuth from '../../Hooks/useAuth';
import { secureApi } from '../../api/client';
import { useLive } from '../../api/socket';

const NotificationBell = () => {
    const { user } = useAuth();
    const queryClient = useQueryClient();
    const live = useLive();
    const key = ['notifications', user?.email];
    const enabled = !!user?.role && !user.needsVerification;
    const { data } = useQuery({
        queryKey: key,
        queryFn: async () => (await secureApi.get('/notifications')).data,
        enabled,
        refetchInterval: live ? 120000 : 30000,
        retry: false,
    });

    if (!enabled) return null;
    const unread = data?.unread || 0;
    const items = data?.items || [];

    const markRead = async () => {
        if (!unread) return;
        try {
            await secureApi.patch('/notifications/read');
            queryClient.invalidateQueries({ queryKey: key });
        } catch (error) {
            console.error('Could not mark notifications as read:', error);
        }
    };
    const close = () => document.activeElement?.blur();

    return (
        <div className="dropdown dropdown-end mr-2" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) markRead(); }}>
            <button type="button" tabIndex={0} className="btn btn-ghost btn-circle" aria-label={`Notifications, ${unread} unread`}>
                <span className="indicator">
                    <FaBell size={18} />
                    {unread > 0 && <span className="indicator-item badge badge-error badge-xs">{unread > 9 ? '9+' : unread}</span>}
                </span>
            </button>
            <ul tabIndex={0} className="dropdown-content z-40 mt-2 w-80 max-w-[85vw] max-h-96 overflow-y-auto bg-base-100 text-gray-800 rounded-box shadow-xl border border-base-300">
                {!items.length && <li className="p-4 text-sm text-gray-500">No notifications yet.</li>}
                {items.map(item => (
                    <li key={item._id} className="border-b border-base-200">
                        <Link to={item.link} onClick={close} className={`block p-3 text-sm hover:bg-blue-50 ${item.read ? '' : 'bg-blue-100 font-semibold'}`}>
                            {item.text}
                            <span className="block text-xs font-normal text-gray-500">{new Date(item.createdAt).toLocaleString()}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default NotificationBell;
