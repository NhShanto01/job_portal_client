import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { toast } from '../../utils/format';
import { LINK_RULES } from '../../utils/links';
import { readResume } from '../../utils/resumeFile';
import { isFull, isJobClosed } from '../../utils/deadline';
import useAuth from '../../Hooks/useAuth';
import { publicApi } from '../../api/client';
import useMyApplications from '../../Hooks/useMyApplications';
import ListState from '../Shared/ListState';
import ApplyBlocked from './ApplyBlocked';

const Mark = ({ show, valid }) => (
    <span className="w-6 text-xl">
        {show && (valid ? <FaCheckCircle className="text-green-600" /> : <FaTimesCircle className="text-red-600" />)}
    </span>
);

const ResumeField = ({ onChange }) => {
    const [status, setStatus] = useState(null);

    const handleFile = async (e) => {
        const input = e.target;
        const file = input.files[0];
        onChange(null);
        if (!file) return setStatus(null);
        try {
            const resume = await readResume(file);
            // ignore the result if another file was picked meanwhile
            if (input.files[0] !== file) return;
            onChange(resume);
            setStatus({ valid: true, text: `Valid file: ${resume.name}` });
        } catch (error) {
            if (input.files[0] !== file) return;
            setStatus({ valid: false, text: `Invalid file. ${error.message}` });
        }
    };

    return (
        <>
            <label className="label" htmlFor="resume">Resume (PDF, up to 2 MB)</label>
            <div className="flex items-center gap-2">
                <input id="resume" type="file" accept=".pdf,application/pdf" onChange={handleFile}
                    className={`file-input w-full ${status ? (status.valid ? 'file-input-success' : 'file-input-error') : ''}`} required />
                <Mark show={!!status} valid={status?.valid} />
            </div>
            {status && <p role="status" className={status.valid ? 'text-green-600' : 'text-red-600'}>{status.text}</p>}
        </>
    );
};

const LinkField = ({ name, value, onChange }) => {
    const { label, example, test } = LINK_RULES[name];
    const filled = value.trim() !== '';
    const valid = filled && test(value);

    return (
        <>
            <label className="label" htmlFor={name}>{label}</label>
            <div className="flex items-center gap-2">
                <input id={name} type="url" value={value} onChange={e => onChange(name, e.target.value)}
                    className={`input w-full ${filled ? (valid ? 'input-success' : 'input-error') : ''}`}
                    placeholder={example} aria-invalid={filled && !valid} required />
                <Mark show={filled} valid={valid} />
            </div>
            {filled && (
                <p role="status" className={valid ? 'text-green-600' : 'text-red-600'}>
                    {valid ? 'Valid link' : `Invalid link. Example: ${example}`}
                </p>
            )}
        </>
    );
};

const JobApply = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const axiosSecure = useAxiosSecure();
    const { user } = useAuth();
    // filled in from the profile; still editable
    const [links, setLinks] = useState({ linkedin: user.profile?.linkedin || '', github: user.profile?.github || '' });
    const savedName = user.profile?.resumeName;
    const [useSaved, setUseSaved] = useState(!!savedName);
    const [resume, setResume] = useState(null);
    const [sending, setSending] = useState(false);
    const queryClient = useQueryClient();
    // checked before the form is shown, so nobody fills it in for nothing
    const job = useQuery({ queryKey: ['job', id], queryFn: async () => (await publicApi.get(`/jobs/${id}`)).data, retry: 1 });
    const mine = useMyApplications();
    const applied = !!mine.data?.some(application => application.jobId === id);

    const allValid = (useSaved || !!resume) && Object.entries(links).every(([name, value]) => LINK_RULES[name].test(value));
    const handleChange = (name, value) => setLinks(previous => ({ ...previous, [name]: value }));

    const submitApplication = async (e) => {
        e.preventDefault();
        if (!allValid) return;
        setSending(true);
        try {
            await axiosSecure.post('/job-applications', { jobId: id, ...links, ...(useSaved ? { useSaved } : { resume }) });
            Swal.fire(toast('success', 'Your application has been submitted'));
            navigate('/dashboard/myApplications');
            queryClient.invalidateQueries({ queryKey: ['my-applications'] });
        } catch (error) {
            Swal.fire(toast('error', error.response?.data?.message || 'Something went wrong!'));
            setSending(false);
        }
    };

    if (job.isPending || mine.isLoading || job.isError) {
        return <ListState isPending={job.isPending || mine.isLoading} isError={job.isError} />;
    }
    if (applied || isJobClosed(job.data) || isFull(job.data)) {
        return <div className="max-w-xl mx-auto my-16"><ApplyBlocked applied={applied} full={!isJobClosed(job.data)} /></div>;
    }

    return (
        <div className="max-w-xl mx-auto">
            <h1 className='text-center text-3xl font-bold my-6'>Provide Your Important Job&apos;s Files and Links</h1>
            <div className="card-body">
                <form onSubmit={submitApplication} className="fieldset">
                    {Object.keys(LINK_RULES).map(name => <LinkField key={name} name={name} value={links[name]} onChange={handleChange} />)}
                    {savedName && (
                        <label className="flex items-center gap-2 mt-2">
                            <input type="checkbox" className="checkbox checkbox-sm" checked={useSaved}
                                onChange={e => { setUseSaved(e.target.checked); setResume(null); }} />
                            <span className="break-all">Use my saved resume: {savedName}</span>
                        </label>
                    )}
                    {!useSaved && <ResumeField onChange={setResume} />}
                    <button disabled={!allValid || sending} className="btn btn-neutral mt-4">Apply</button>
                </form>
            </div>
        </div>
    );
};

export default JobApply;
