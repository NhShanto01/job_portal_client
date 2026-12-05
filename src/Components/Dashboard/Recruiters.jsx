import { useQuery, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import ListState from '../Shared/ListState';
import Avatar from '../Shared/Avatar';
import { toast } from '../../utils/format';

const LABELS = {
    pending: ['Waiting', 'badge-warning'],
    approved: ['Approved', 'badge-success'],
    rejected: ['Not approved', 'badge-error'],
};
const ORDER = { pending: 0, rejected: 1, approved: 2 };

const Recruiters = () => {
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();
    const { data: users = [], isPending, isError } = useQuery({
        queryKey: ['users'],
        queryFn: async () => (await axiosSecure.get('/users')).data,
        refetchOnMount: 'always',
    });
    const recruiters = users.filter(user => user.role === 'Recruiter')
        .map(user => ({ ...user, approval: user.approval || 'approved' }))
        .sort((a, b) => ORDER[a.approval] - ORDER[b.approval]);

    const decide = async (user, approval) => {
        try {
            await axiosSecure.patch(`/users/${user._id}/approval`, { approval });
            await queryClient.invalidateQueries({ queryKey: ['users'] });
            Swal.fire(toast('success', approval === 'approved' ? 'Recruiter approved' : 'Approval refused'));
        } catch (error) {
            Swal.fire(toast('error', error.response?.data?.message || 'Could not save'));
        }
    };

    return (
        <div>
            <h1 className="text-2xl font-bold mb-1">Recruiter Approval</h1>
            <p className="text-sm text-gray-500 mb-4">Only approved recruiters can post or edit jobs. Jobs already posted stay until you delete them in Manage Jobs.</p>
            <ListState isPending={isPending} isError={isError} isEmpty={!recruiters.length} emptyText="No recruiters yet." />
            <div className="overflow-x-auto">
                <table className="table">
                    <thead>
                        <tr><th>Recruiter</th><th>Company</th><th>Status</th><th>Action</th></tr>
                    </thead>
                    <tbody>
                        {recruiters.map(user => (
                            <tr key={user._id}>
                                <td>
                                    <div className="flex items-center gap-3">
                                        <Avatar src={user.photoURL} name={user.name || user.email} />
                                        <div>
                                            <div className="font-semibold">{user.name}</div>
                                            <div className="text-sm">{user.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    {user.company || '-'}
                                    {/^https?:\/\//i.test(user.website) && <a href={user.website} target="_blank" rel="noreferrer" className="link link-primary block text-sm">Website</a>}
                                </td>
                                <td><span className={`badge whitespace-nowrap ${LABELS[user.approval][1]}`}>{LABELS[user.approval][0]}</span></td>
                                <td className="whitespace-nowrap space-x-2">
                                    {user.approval !== 'approved' && <button className="btn btn-xs btn-success" onClick={() => decide(user, 'approved')}>Approve</button>}
                                    {user.approval !== 'rejected' && <button className="btn btn-xs btn-error btn-outline" onClick={() => decide(user, 'rejected')}>{user.approval === 'approved' ? 'Revoke' : 'Reject'}</button>}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Recruiters;
