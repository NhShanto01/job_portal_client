import { useState } from 'react';
import { isFull, limitOf } from '../../utils/deadline';
import { FaTrash } from 'react-icons/fa';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import useDeleteJob from '../../Hooks/useDeleteJob';
import ListState from '../Shared/ListState';
import Deadline from '../Shared/Deadline';

// the admin sees every job and may delete any of them
const ManageJobs = () => {
    const axiosSecure = useAxiosSecure();
    const { data: jobs = [], isPending, isError } = useQuery({
        queryKey: ['admin-jobs'],
        queryFn: async () => (await axiosSecure.get('/admin/jobs')).data,
    });
    const deleteJob = useDeleteJob();
    const [term, setTerm] = useState('');
    const query = term.trim().toLowerCase();
    const shown = jobs.filter(job => [job.title, job.company, job.hr_email].some(value => value?.toLowerCase().includes(query)));

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Manage Jobs - {jobs.length}</h1>
            <input type="search" className="input w-full max-w-md mb-4" placeholder="Search by title, company or recruiter email"
                aria-label="Search jobs" value={term} onChange={e => setTerm(e.target.value)} />
            <ListState isPending={isPending} isError={isError} isEmpty={!shown.length} emptyText="No jobs found." />
            <div className="overflow-x-auto">
                <table className="table">
                    <thead>
                        <tr><th></th><th>Job Title</th><th>Company</th><th>Recruiter</th><th>Deadline</th><th>Applicants</th><th>Action</th></tr>
                    </thead>
                    <tbody>
                        {shown.map((job, index) => (
                            <tr key={job._id}>
                                <th>{index + 1}</th>
                                <td>{job.title}</td>
                                <td>{job.company}</td>
                                <td>{job.hr_email}</td>
                                <td><Deadline date={job.applicationDeadline} closed={job.closed} /></td>
                                <td className="whitespace-nowrap">
                                    {job.applicantsCount || 0} / {limitOf(job)}
                                    {isFull(job) && <span className="badge badge-warning badge-sm ml-2">Full</span>}
                                </td>
                                <td>
                                    <button className="btn btn-sm btn-error btn-outline" onClick={() => deleteJob(job)}><FaTrash /> Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageJobs;
