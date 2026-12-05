import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { FaDownload } from 'react-icons/fa';
import ChatBox from '../Shared/ChatBox';
import ChatButton from '../Shared/ChatButton';
import useUnreadMessages from '../../Hooks/useUnreadMessages';
import { downloadCsv } from '../../utils/csv';
import { timeline } from '../../utils/timeline';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import ListState from '../Shared/ListState';
import Avatar from '../Shared/Avatar';
import { toast } from '../../utils/format';
import { saveBlob } from '../../utils/resumeFile';
import { splitList } from '../../utils/text';
import { formatInterview } from '../../utils/interview';
import askInterview from './askInterview';

const STATUSES = ['Under Review', 'Set Interview', 'Hired', 'Rejected'];

const ViewApplicants = () => {
    const { job_id } = useParams();
    const axiosSecure = useAxiosSecure();
    const [term, setTerm] = useState('');
    const [filter, setFilter] = useState('All');
    const { data: applications = [], isPending, isError, refetch } = useQuery({
        queryKey: ['applicants', job_id],
        queryFn: async () => (await axiosSecure.get(`/job-application/jobs/${job_id}`)).data,
        retry: false,
    });

    const unread = useUnreadMessages();
    const [params, setParams] = useSearchParams();
    const chat = applications.find(application => application._id === params.get('chat'));
    const query = term.trim().toLowerCase();
    const shown = applications.filter(application =>
        (filter === 'All' || (application.status || 'New') === filter) &&
        [application.applicantEmail, ...Object.values(application.applicant || {}).filter(v => !v.startsWith('data:'))]
            .some(value => value.toLowerCase().includes(query)));

    const handleExport = () => downloadCsv('applicants.csv',
        ['Name', 'Email', 'Phone', 'Title', 'Degree', 'Skills', 'Status', 'Interview', 'LinkedIn', 'GitHub', 'Applied on'],
        shown.map(a => [
            a.applicant?.name, a.applicantEmail, a.applicant?.phone, a.applicant?.headline, a.applicant?.degree, a.applicant?.skills,
            a.status || 'New', a.interview ? `${a.interview.at.replace('T', ' ')} ${a.interview.note || ''}`.trim() : '',
            a.linkedin, a.github, timeline(a)[0].at.slice(0, 10),
        ]));

    const handleResume = async (application) => {
        try {
            const res = await axiosSecure.get(`/job-application/${application._id}/resume`, { responseType: 'blob' });
            saveBlob(res.data, application.resumeName);
        } catch {
            Swal.fire(toast('error', 'Could not download the resume'));
        }
    };

    const update = async (application, status) => {
        const change = { status };
        if (status === 'Set Interview') {
            change.interview = await askInterview(application.interview);
            if (!change.interview) return;
        }
        try {
            await axiosSecure.patch(`/job-application/${application._id}`, change);
            refetch();
            Swal.fire(toast('success', 'Saved. The candidate has been notified.'));
        } catch (error) {
            Swal.fire(toast('error', error.response?.data?.message || 'Could not update the status'));
        }
    };

    return (
        <div className="max-w-5xl mx-auto p-4 mb-8">
            <h2 className="text-3xl text-center font-semibold my-4">All Applicants - {applications.length}</h2>
            <Link to="/dashboard/myPostedJobs" className="link">← My Posted Jobs</Link>
            <div className="flex flex-wrap gap-2 my-4">
                <input type="search" className="input flex-1 min-w-60" placeholder="Search by name, email, skill or degree"
                    aria-label="Search applicants" value={term} onChange={e => setTerm(e.target.value)} />
                <select className="select w-48" aria-label="Filter by status" value={filter} onChange={e => setFilter(e.target.value)}>
                    {['All', 'New', ...STATUSES].map(item => <option key={item}>{item}</option>)}
                </select>
                <button type="button" className="btn btn-outline" onClick={handleExport} disabled={!shown.length}><FaDownload /> Download CSV</button>
            </div>
            <ListState isPending={isPending} isError={isError} isEmpty={!shown.length}
                emptyText={applications.length ? 'No applicant matches.' : 'No one has applied yet.'} />
            <ul className="space-y-4">
                {shown.map(application => {
                    const applicant = application.applicant || {};
                    return (
                        <li key={application._id} className="card bg-base-100 border border-base-300 shadow-sm p-4">
                            <div className="flex flex-wrap items-start gap-4">
                                <Avatar src={applicant.photoURL} name={applicant.name || application.applicantEmail} className="w-16 h-16 rounded-full" />
                                <div className="flex-1 min-w-60">
                                    <h3 className="text-xl font-semibold">{applicant.name || application.applicantEmail}</h3>
                                    {applicant.headline && <p>{applicant.headline}</p>}
                                    <p className="text-sm text-gray-600">{application.applicantEmail}{applicant.phone && ` · ${applicant.phone}`}</p>
                                    {applicant.degree && <p className="text-sm text-gray-600">{applicant.degree}</p>}
                                    <div className="flex flex-wrap gap-1 mt-2">
                                        {splitList(applicant.skills || '').map(skill => <span key={skill} className="badge badge-outline h-auto">{skill}</span>)}
                                    </div>
                                    <div className="flex flex-wrap gap-3 mt-2">
                                        {application.resumeName && (
                                            <button type="button" onClick={() => handleResume(application)} title={application.resumeName} className="link link-primary">
                                                Resume (PDF)
                                            </button>
                                        )}
                                        {/* older applications saved the resume as a link */}
                                        {['resume', 'linkedin', 'github'].map(key => /^https?:\/\//i.test(application[key]) && (
                                            <a key={key} href={application[key]} target="_blank" rel="noreferrer" className="link link-primary capitalize">{key}</a>
                                        ))}
                                    </div>
                                </div>
                                <div className="w-full sm:w-56 space-y-2">
                                    <ChatButton unread={unread[application._id]} onClick={() => setParams({ chat: application._id })} />
                                    <select aria-label={`Status of ${application.applicantEmail}`} value={application.status || ''}
                                        onChange={e => update(application, e.target.value)} className="select select-sm w-full">
                                        <option value="" disabled>New - change status</option>
                                        {STATUSES.map(item => <option key={item}>{item}</option>)}
                                    </select>
                                    {/* interviews chosen before times could be saved */}
                                    {application.status === 'Set Interview' && !application.interview && (
                                        <button type="button" className="link text-sm" onClick={() => update(application, 'Set Interview')}>Add interview time</button>
                                    )}
                                    {application.interview && (
                                        <div className="text-sm bg-blue-50 rounded p-2 break-words">
                                            <p className="font-semibold">Interview: {formatInterview(application.interview.at)}</p>
                                            {application.interview.note && <p>{application.interview.note}</p>}
                                            <button type="button" className="link" onClick={() => update(application, 'Set Interview')}>Change time</button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </li>
                    );
                })}
            </ul>
            {chat && <ChatBox key={chat._id} applicationId={chat._id} title={chat.applicant?.name || chat.applicantEmail} onClose={() => setParams({}, { replace: true })} />}
        </div>
    );
};

export default ViewApplicants;
