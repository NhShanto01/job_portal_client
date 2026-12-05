import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import useAuth from '../../Hooks/useAuth';
import { socket } from '../../api/socket';

// keeps one connection open for the signed-in user and refreshes whatever the server says changed
const LiveUpdates = () => {
    const { user } = useAuth();
    const queryClient = useQueryClient();
    const email = user?.role && !user.needsVerification ? user.email : null;

    useEffect(() => {
        if (!email) return;
        const refresh = (...queryKey) => queryClient.invalidateQueries({ queryKey });
        const handlers = {
            chat: ({ applicationId }) => { refresh('chat', applicationId); refresh('unread-messages'); refresh('recruiter-stats'); },
            read: () => { refresh('unread-messages'); refresh('recruiter-stats'); },
            // a notification usually means an application changed as well
            notification: () => { refresh('notifications'); refresh('my-applications'); refresh('recruiter-stats'); },
            // catches up on anything missed while disconnected
            connect: () => { refresh('chat'); refresh('unread-messages'); refresh('notifications'); },
        };
        Object.entries(handlers).forEach(([event, handler]) => socket.on(event, handler));
        socket.connect();
        return () => {
            Object.entries(handlers).forEach(([event, handler]) => socket.off(event, handler));
            socket.disconnect();
        };
    }, [email, queryClient]);

    return null;
};

export default LiveUpdates;
