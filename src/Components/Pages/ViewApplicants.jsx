import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import ListState from '../Shared/ListState';
import { toast } from '../../utils/format';
import { saveBlob } from '../../utils/resumeFile';

const ViewApplicants = () => {
    const { job_id } = useParams();
    const axiosSecure = useAxiosSecure();
    const { data: applications = [], isPending, isError, refetch } = useQuery({
        queryKey: ['applicants', job_id],
        queryFn: async () => (await axiosSecure.get(`/job-application/jobs/${job_id}`)).data,
        retry: false,
    });

    const handleResume = async (application) => {
        try {
            const res = await axiosSecure.get(`/job-application/${application._id}/resume`, { responseType: 'blob' });
            saveBlob(res.data, application.resumeName);
        } catch {
            Swal.fire(toast('error', 'Could not download the resume'));
        }
    };

    const handleStatusUpdate = async (id, status) => {
        try {
            await axiosSecure.patch(`/job-application/${id}`, { status });
            refetch();
            Swal.fire(toast('success', 'Status Has Been Updated'));
        } catch {
            Swal.fire(toast('error', 'Could not update the status'));
        }
    };

    return (
        <div className="container mx-auto p-4 mb-8">
            <h2 className="text-3xl text-center font-semibold my-4">All Applicants</h2>
            <Link to="/dashboard/myPostedJobs" className="link">← My Posted Jobs</Link>
            <ListState isPending={isPending} isError={isError} isEmpty={!applications.length} emptyText="No one has applied yet." />
            <div className="overflow-x-auto">
                <table className="table">
                    <thead>
                        <tr><th></th><th>Applicant Email</th><th>Links</th><th>Update Status</th></tr>
                    </thead>
                    <tbody>
                        {applications.map((application, index) => (
                            <tr key={application._id}>
                                <th>{index + 1}</th>
                                <td>{application.applicantEmail}</td>
                                <td className="space-x-2">
                                    {application.resumeName && (
                                        <button type="button" onClick={() => handleResume(application)} title={application.resumeName} className="link link-primary">
                                            Resume (PDF)
                                        </button>
                                    )}
                                    {/* older applications saved the resume as a link */}
                                    {['resume', 'linkedin', 'github'].map(key => /^https?:\/\//i.test(application[key]) && (
                                        <a key={key} href={application[key]} target="_blank" rel="noreferrer" className="link link-primary capitalize">{key}</a>
                                    ))}
                                </td>
                                <td>
                                    <select
                                        onChange={(e) => handleStatusUpdate(application._id, e.target.value)}
                                        value={application.status || ''}
                                        className="select select-xs">
                                        <option value="" disabled>Change Status</option>
                                        <option>Under Review</option>
                                        <option>Set Interview</option>
                                        <option>Hired</option>
                                        <option>Rejected</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ViewApplicants;
