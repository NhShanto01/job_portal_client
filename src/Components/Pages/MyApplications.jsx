import { Link, useSearchParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import useMyApplications from '../../Hooks/useMyApplications';
import useUnreadMessages from '../../Hooks/useUnreadMessages';
import ListState from '../Shared/ListState';
import Deadline from '../Shared/Deadline';
import Timeline from '../Shared/Timeline';
import ChatBox from '../Shared/ChatBox';
import ChatButton from '../Shared/ChatButton';
import { formatInterview } from '../../utils/interview';

const MyApplications = () => {
    const axiosSecure = useAxiosSecure();
    const { data: applications = [], isPending, isError, refetch } = useMyApplications();
    const unread = useUnreadMessages();
    // the open chat is kept in the address, so a notification can lead straight to it
    const [params, setParams] = useSearchParams();
    const chat = applications.find(application => application._id === params.get('chat'));

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it!',
        });
        if (!result.isConfirmed) return;
        try {
            await axiosSecure.delete(`/job-application/${id}`);
            refetch();
            Swal.fire({ title: 'Deleted!', text: 'Your application has been deleted.', icon: 'success' });
        } catch {
            Swal.fire({ title: 'Could not delete', icon: 'error' });
        }
    };

    return (
        <div>
            <h1 className="text-2xl text-center my-4">My Applications</h1>
            <ListState isPending={isPending} isError={isError} isEmpty={!applications.length} emptyText="You have not applied to any jobs yet." />
            <ul className="space-y-4 max-w-4xl mx-auto">
                {applications.map(application => (
                    <li key={application._id} className="card bg-base-100 border border-base-300 shadow-sm p-4">
                        <div className="flex flex-wrap items-start gap-3">
                            <img src={application.company_logo} alt="" className="mask mask-squircle h-12 w-12" />
                            <div className="flex-1 min-w-48">
                                <h2 className="font-bold text-lg">{application.title || 'Job no longer available'}</h2>
                                <p className="text-sm opacity-70">{application.company} · {application.location}</p>
                                <p className="text-sm">Deadline: <Deadline date={application.applicationDeadline} closed={application.closed} /></p>
                            </div>
                            <span className="badge badge-outline whitespace-nowrap">{application.status || 'Submitted'}</span>
                        </div>
                        <div className="overflow-x-auto my-3"><Timeline application={application} /></div>
                        {application.interview && (
                            <p className="alert alert-info text-sm mb-3 break-words">
                                <span><strong>Interview: {formatInterview(application.interview.at)}</strong> {application.interview.note}</span>
                            </p>
                        )}
                        <div className="flex flex-wrap justify-end gap-2">
                            {application.title && <ChatButton unread={unread[application._id]} onClick={() => setParams({ chat: application._id })} />}
                            {application.title && <Link to={`/jobs/${application.jobId}`} className="btn btn-sm btn-ghost">Details</Link>}
                            <button className="btn btn-sm btn-error" onClick={() => handleDelete(application._id)}>Delete</button>
                        </div>
                    </li>
                ))}
            </ul>
            {chat && <ChatBox key={chat._id} applicationId={chat._id} title={`${chat.title} at ${chat.company}`} onClose={() => setParams({}, { replace: true })} />}
        </div>
    );
};

export default MyApplications;
