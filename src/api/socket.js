import { useSyncExternalStore } from 'react';
import { io } from 'socket.io-client';
import { API_URL } from './client';

// API_URL may be a full address, or a path such as /api when one host forwards to the server
const address = new URL(API_URL, window.location.origin);

export const socket = io(address.origin, {
    path: `${address.pathname.replace(/\/$/, '')}/socket.io`,
    withCredentials: true,
    autoConnect: false,
});

const subscribe = (changed) => {
    socket.on('connect', changed);
    socket.on('disconnect', changed);
    return () => {
        socket.off('connect', changed);
        socket.off('disconnect', changed);
    };
};

// while connected the app can ask the server much less often
export const useLive = () => useSyncExternalStore(subscribe, () => socket.connected);
