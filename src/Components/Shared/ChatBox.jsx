import { useEffect, useRef, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { FaPaperPlane } from 'react-icons/fa';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { useLive } from '../../api/socket';
import ListState from './ListState';
import { toast } from '../../utils/format';

// the conversation about one application. The server signals new messages;
// without that connection they are fetched every few seconds
const ChatBox = ({ applicationId, title, onClose }) => {
    const axiosSecure = useAxiosSecure();
    const live = useLive();
    const queryClient = useQueryClient();
    const [draft, setDraft] = useState('');
    const [sending, setSending] = useState(false);
    const dialog = useRef(null);
    const end = useRef(null);
    const key = ['chat', applicationId];
    const { data: items = [], isPending, isError } = useQuery({
        queryKey: key,
        queryFn: async () => {
            const { data } = await axiosSecure.get(`/job-application/${applicationId}/messages`);
            queryClient.invalidateQueries({ queryKey: ['unread-messages'] });
            return data;
        },
        refetchInterval: live ? 60000 : 4000,
        refetchOnMount: 'always',
        retry: false,
    });

    useEffect(() => {
        if (!dialog.current.open) dialog.current.showModal();
    }, []);
    useEffect(() => {
        end.current?.scrollIntoView({ block: 'nearest' });
    }, [items.length]);

    const handleSend = async (e) => {
        e.preventDefault();
        const text = draft.trim();
        if (!text || sending) return;
        setSending(true);
        try {
            await axiosSecure.post(`/job-application/${applicationId}/messages`, { text });
            setDraft('');
            await queryClient.invalidateQueries({ queryKey: key });
        } catch (error) {
            // shown inside the dialog, where it cannot be hidden behind it
            Swal.fire({ ...toast('error', error.response?.data?.message || 'Message not sent'), target: dialog.current });
        }
        setSending(false);
    };

    return (
        <dialog ref={dialog} className="modal" onClose={onClose} aria-label={`Chat: ${title}`}>
            <div className="modal-box flex flex-col max-h-[85vh]">
                <div className="flex justify-between items-center gap-3">
                    <h3 className="font-bold truncate">{title}</h3>
                    <button type="button" className="btn btn-sm btn-circle btn-ghost" aria-label="Close chat" onClick={() => dialog.current.close()}>✕</button>
                </div>
                <div className="overflow-y-auto h-80 my-3 pr-1">
                    <ListState isPending={isPending} isError={isError} isEmpty={!items.length} emptyText="No messages yet. Say hello." />
                    {items.map(message => (
                        <div key={message._id} className={`chat ${message.mine ? 'chat-end' : 'chat-start'}`}>
                            <div className={`chat-bubble whitespace-pre-wrap break-words ${message.mine ? 'chat-bubble-primary' : ''}`}>{message.text}</div>
                            <div className="chat-footer text-xs opacity-60">{new Date(message.createdAt).toLocaleString()}</div>
                        </div>
                    ))}
                    <div ref={end} />
                </div>
                <form onSubmit={handleSend} className="flex gap-2">
                    <input className="input flex-1" value={draft} maxLength={1000} placeholder="Write a message" aria-label="Message" autoFocus
                        onChange={e => setDraft(e.target.value)} />
                    <button className="btn btn-primary" disabled={sending || !draft.trim()} aria-label="Send"><FaPaperPlane /></button>
                </form>
            </div>
        </dialog>
    );
};

export default ChatBox;
