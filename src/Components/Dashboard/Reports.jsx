import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import useDeleteJob from '../../Hooks/useDeleteJob';
import ListState from '../Shared/ListState';
import { toast } from '../../utils/format';

const Reports = () => {
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();
    const deleteJob = useDeleteJob();
    const { data: reports = [], isPending, isError } = useQuery({
        queryKey: ['admin-reports'],
        queryFn: async () => (await axiosSecure.get('/admin/reports')).data,
        refetchOnMount: 'always',
    });

    const dismiss = async (id) => {
        try {
            await axiosSecure.delete(`/admin/reports/${id}`);
            queryClient.invalidateQueries({ queryKey: ['admin-reports'] });
        } catch {
            Swal.fire(toast('error', 'Could not dismiss the report'));
        }
    };

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Reported Jobs - {reports.length}</h1>
            <ListState isPending={isPending} isError={isError} isEmpty={!reports.length} emptyText="No reports. All clear." />
            <ul className="space-y-3">
                {reports.map(report => (
                    <li key={report._id} className="card bg-base-100 border border-base-300 p-4">
                        <div className="flex flex-wrap justify-between gap-3">
                            <div className="min-w-60 flex-1">
                                <Link to={`/jobs/${report.job._id}`} className="link text-lg font-semibold">{report.job.title || 'Removed job'}</Link>
                                <p className="text-sm">{report.job.company} · posted by {report.job.hr_email}</p>
                                <p className="mt-2"><span className="badge badge-error badge-outline mr-2">{report.reason}</span></p>
                                {report.details && <p className="mt-1 break-words">{report.details}</p>}
                                <p className="text-xs text-gray-500 mt-1">By {report.email} on {new Date(report.createdAt).toLocaleString()}</p>
                            </div>
                            <div className="flex gap-2 items-start">
                                <button className="btn btn-sm" onClick={() => dismiss(report._id)}>Dismiss</button>
                                <button className="btn btn-sm btn-error" onClick={() => deleteJob(report.job)}>Delete job</button>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Reports;
