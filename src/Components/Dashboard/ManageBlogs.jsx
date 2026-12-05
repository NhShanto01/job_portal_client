import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { FaEdit, FaPlus, FaTrash } from 'react-icons/fa';
import Swal from 'sweetalert2';
import useList from '../../Hooks/useList';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import ListState from '../Shared/ListState';
import BlogForm from './BlogForm';
import { toast } from '../../utils/format';

const ManageBlogs = () => {
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();
    const { data: blogs, isPending, isError } = useList('/blogs');
    // null: the form is closed; {}: a new post; otherwise the post being edited
    const [editing, setEditing] = useState(null);

    const refresh = () => queryClient.invalidateQueries({ queryKey: ['/blogs'] });
    const failed = (error) => Swal.fire(toast('error', error.response?.data?.message || 'Something went wrong. Try again.'));

    const handleSave = async (values) => {
        try {
            if (editing._id) await axiosSecure.put(`/blogs/${editing._id}`, values);
            else await axiosSecure.post('/blogs', values);
            refresh();
            Swal.fire(toast('success', editing._id ? 'Blog updated' : 'Blog published'));
            setEditing(null);
        } catch (error) {
            failed(error);
        }
    };

    const handleDelete = async (blog) => {
        const answer = await Swal.fire({
            icon: 'warning', titleText: `Delete "${blog.b_title}"?`, showCancelButton: true,
            confirmButtonText: 'Delete', confirmButtonColor: '#dc2626',
        });
        if (!answer.isConfirmed) return;
        try {
            await axiosSecure.delete(`/blogs/${blog._id}`);
            if (editing?._id === blog._id) setEditing(null);
            refresh();
        } catch (error) {
            failed(error);
        }
    };

    return (
        <div>
            <div className="flex flex-wrap justify-between gap-2 mb-4">
                <h1 className="text-2xl font-bold">Manage Blogs - {blogs.length}</h1>
                {!editing && <button className="btn btn-neutral btn-sm" onClick={() => setEditing({})}><FaPlus /> New blog</button>}
            </div>
            {editing && <BlogForm key={editing._id || 'new'} blog={editing} onSubmit={handleSave} onCancel={() => setEditing(null)} />}
            <ListState isPending={isPending} isError={isError} isEmpty={!blogs.length} emptyText="No blogs yet." />
            <ul className="space-y-3">
                {[...blogs].reverse().map(blog => (
                    <li key={blog._id} className="card bg-base-100 border border-base-300 p-3 flex-row flex-wrap items-center gap-3">
                        <img src={blog.b_image} alt="" className="w-24 h-16 object-cover rounded" />
                        <div className="flex-1 min-w-40">
                            <p className="font-semibold">{blog.b_title}</p>
                            <p className="text-xs text-gray-500">{blog.a_name} · {blog.b_date}</p>
                        </div>
                        <div className="flex gap-2">
                            <button className="btn btn-sm btn-outline" onClick={() => setEditing(blog)}><FaEdit /> Edit</button>
                            <button className="btn btn-sm btn-error btn-outline" onClick={() => handleDelete(blog)}><FaTrash /> Delete</button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ManageBlogs;
