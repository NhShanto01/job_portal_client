import { useState } from 'react';
import Swal from 'sweetalert2';
import useAuth from '../../Hooks/useAuth';
import Avatar from '../Shared/Avatar';
import { toProfilePhoto } from '../../utils/image';
import { toast } from '../../utils/format';

const Profile = () => {
    const { user, updateAccount } = useAuth();
    const [name, setName] = useState(user.displayName);
    const [photo, setPhoto] = useState('');
    const [saving, setSaving] = useState(false);

    const handlePhoto = async (e) => {
        const file = e.target.files[0];
        if (!file) return setPhoto('');
        try {
            setPhoto(await toProfilePhoto(file));
        } catch (error) {
            e.target.value = '';
            Swal.fire({ icon: 'warning', title: 'Photo not added', text: error.message });
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        const form = e.target;
        setSaving(true);
        try {
            await updateAccount({ name, photoURL: photo });
            setPhoto('');
            form.elements.photo.value = '';
            Swal.fire(toast('success', 'Profile updated'));
        } catch (error) {
            Swal.fire(toast('error', error.response?.data?.message || 'Could not update the profile'));
        }
        setSaving(false);
    };

    return (
        <div>
            <h1 className="text-2xl font-bold">User Profile</h1>
            <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-xl my-6">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                    <Avatar src={photo || user.photoURL} name={user.displayName} className="w-40 h-40 rounded-box border-2 text-4xl" />
                    <div>
                        <h2 className="text-3xl font-bold">{user.displayName}</h2>
                        <p className="text-gray-600">{user.email}</p>
                        <p className="text-gray-600">User Role: {user.role}</p>
                    </div>
                </div>
                <form onSubmit={handleSave} className="fieldset max-w-sm mt-6">
                    <label className="label">Name</label>
                    <input value={name} onChange={e => setName(e.target.value)} className="input w-full" required />
                    <label className="label">Change photo</label>
                    <input type="file" name="photo" accept="image/*" onChange={handlePhoto} className="file-input w-full" />
                    <button disabled={saving || !user.role} className="btn btn-neutral mt-3">Save changes</button>
                </form>
            </div>
        </div>
    );
};

export default Profile;
