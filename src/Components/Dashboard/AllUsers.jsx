import { useQuery, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import useAuth from '../../Hooks/useAuth';
import Avatar from '../Shared/Avatar';
import ListState from '../Shared/ListState';
import { toast } from '../../utils/format';

const AllUsers = () => {
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();
    const { user: currentUser } = useAuth();

    const { data: users = [], isPending, isError } = useQuery({
        queryKey: ['users'],
        queryFn: async () => (await axiosSecure.get('/users')).data,
    });
    const { data: removed = [] } = useQuery({
        queryKey: ['blocked-users'],
        queryFn: async () => (await axiosSecure.get('/blocked-users')).data,
    });

    const refresh = () => ['users', 'blocked-users', '/jobs', 'admin-jobs'].forEach(key => queryClient.invalidateQueries({ queryKey: [key] }));

    const change = async (url, done) => {
        try {
            await axiosSecure.delete(url);
            Swal.fire(toast('success', done));
        } catch (error) {
            Swal.fire(toast('error', error.response?.data?.message || 'Something went wrong. Try again.'));
        }
        refresh();
    };

    const handleDelete = async (user) => {
        const answer = await Swal.fire({
            icon: 'warning',
            titleText: `Remove ${user.email}?`,
            text: 'Their jobs, applications and resumes are deleted for good, and they cannot sign in until you unblock them.',
            showCancelButton: true,
            confirmButtonText: 'Remove user',
            confirmButtonColor: '#dc2626',
        });
        if (answer.isConfirmed) await change(`/users/${user._id}`, 'User removed');
    };

    return (
        <div>
            <div>
                <h1 className="text-2xl font-bold text-center">All Users</h1>
                <h2 className="text-2xl font-bold text-center">Total Users: {users.length}</h2>
            </div>
            <ListState isPending={isPending} isError={isError} isEmpty={!users.length} emptyText="No users found." />
            <div className="overflow-x-auto">
                <table className="table w-full">
                    <thead>
                        <tr><th></th><th>Name</th><th>Email</th><th>Role</th><th>Action</th></tr>
                    </thead>
                    <tbody>
                        {users.map((user, index) => (
                            <tr key={user._id}>
                                <th>{index + 1}</th>
                                <td className="flex items-center space-x-2">
                                    <Avatar src={user.photoURL} name={user.name || user.email} />
                                    <div>{user.name}</div>
                                </td>
                                <td>{user.email}</td>
                                <td>{user.role}</td>
                                <td>
                                    <button disabled={user.email === currentUser.email} onClick={() => handleDelete(user)}
                                        className="btn btn-error btn-xs">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {removed.length > 0 && (
                <div className="mt-8">
                    <h2 className="text-xl font-bold mb-2">Removed accounts - {removed.length}</h2>
                    <div className="overflow-x-auto">
                        <table className="table w-full">
                            <thead>
                                <tr><th>Name</th><th>Email</th><th>Role</th><th>Action</th></tr>
                            </thead>
                            <tbody>
                                {removed.map(entry => (
                                    <tr key={entry._id}>
                                        <td>{entry.name}</td>
                                        <td>{entry.email}</td>
                                        <td>{entry.role}</td>
                                        <td>
                                            <button onClick={() => change(`/blocked-users/${entry._id}`, 'User unblocked')}
                                                className="btn btn-xs btn-outline">Unblock</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AllUsers;
