import { useState } from 'react';
import Swal from 'sweetalert2';
import { toCover } from '../../utils/image';
import { toast } from '../../utils/format';

// for a new post and for editing; `blog` holds the starting values
const BlogForm = ({ blog = {}, onSubmit, onCancel }) => {
    const [title, setTitle] = useState(blog.b_title || '');
    const [body, setBody] = useState(blog.b_text || '');
    const [image, setImage] = useState('');
    const [saving, setSaving] = useState(false);
    const preview = image || blog.b_image;

    const handleImage = async (e) => {
        const input = e.target;
        const file = input.files[0];
        if (!file) return setImage('');
        try {
            setImage(await toCover(file));
        } catch (error) {
            input.value = '';
            setImage('');
            Swal.fire({ icon: 'warning', title: 'Picture not added', text: error.message });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!preview) return Swal.fire(toast('info', 'Please wait for the picture to load'));
        setSaving(true);
        await onSubmit({ b_title: title, b_text: body, ...(image && { b_image: image }) });
        setSaving(false);
    };

    return (
        <form onSubmit={handleSubmit} className="card bg-base-100 border border-base-300 p-4 space-y-3 mb-6">
            <h2 className="text-xl font-bold">{blog._id ? 'Edit blog' : 'New blog'}</h2>
            <label className="block text-sm">
                Title
                <input className="input w-full" value={title} maxLength={150} onChange={e => setTitle(e.target.value)} required />
            </label>
            <label className="block text-sm">
                Text
                <textarea className="textarea w-full" rows="8" value={body} maxLength={10000} onChange={e => setBody(e.target.value)} required />
            </label>
            <label className="block text-sm">
                Cover picture{blog.b_image && ' (choose a file only to change it)'}
                <input type="file" accept="image/*" onChange={handleImage} className="file-input w-full" required={!blog.b_image} />
            </label>
            {preview && <img src={preview} alt="Cover preview" className="h-40 rounded object-cover self-start" />}
            <div className="flex gap-2">
                <button className="btn btn-neutral" disabled={saving}>{blog._id ? 'Save changes' : 'Publish'}</button>
                <button type="button" className="btn" onClick={onCancel}>Cancel</button>
            </div>
        </form>
    );
};

export default BlogForm;
