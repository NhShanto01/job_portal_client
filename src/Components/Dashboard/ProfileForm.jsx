import { useState } from 'react';
import Swal from 'sweetalert2';
import useAuth from '../../Hooks/useAuth';
import SearchSelect from '../Shared/SearchSelect';
import { fieldsFor } from './profileFields';
import { toProfilePhoto } from '../../utils/image';
import { toast } from '../../utils/format';

const ProfileForm = ({ onClose }) => {
    const { user, updateAccount } = useAuth();
    const fields = fieldsFor(user.role);
    const [values, setValues] = useState(() => ({
        name: user.displayName || '',
        ...Object.fromEntries(fields.map(field => [field.key, user.profile?.[field.key] || ''])),
    }));
    const [photo, setPhoto] = useState('');
    const [saving, setSaving] = useState(false);

    const set = (key, value) => setValues(previous => ({ ...previous, [key]: value }));
    const isWrong = (field) => !!field.link && !!values[field.key].trim() && !field.link.test(values[field.key].trim());
    const blocked = saving || fields.some(isWrong);

    const handlePhoto = async (e) => {
        const input = e.target;
        const file = input.files[0];
        if (!file) return setPhoto('');
        try {
            setPhoto(await toProfilePhoto(file));
        } catch (error) {
            input.value = '';
            setPhoto('');
            Swal.fire({ icon: 'warning', title: 'Photo not added', text: error.message });
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        if (blocked) return;
        setSaving(true);
        try {
            await updateAccount({ ...values, photoURL: photo });
            Swal.fire(toast('success', 'Profile updated'));
            onClose();
        } catch (error) {
            Swal.fire(toast('error', error.response?.data?.message || 'Could not update the profile'));
            setSaving(false);
        }
    };

    const control = (field) => {
        const value = values[field.key];
        if (field.options) {
            return <SearchSelect label={field.label} multiple={field.tags} options={field.options} placeholder={`Search ${field.label.toLowerCase()}`}
                value={value} onChange={next => set(field.key, next)} />;
        }
        const props = { value, maxLength: field.max, onChange: e => set(field.key, e.target.value) };
        return (
            <label className="block text-sm">
                {field.label}
                {field.area
                    ? <textarea rows="4" className="textarea w-full" {...props} />
                    : <input type={field.type || 'text'} className={`input input-sm w-full ${isWrong(field) ? 'input-error' : ''}`} {...props} />}
                {isWrong(field) && <span className="text-red-600">Invalid link. Example: {field.link.hint}</span>}
            </label>
        );
    };

    return (
        <form onSubmit={handleSave} className="grid sm:grid-cols-2 gap-4">
            <label className="block text-sm">
                Name
                <input className="input input-sm w-full" value={values.name} maxLength={100} onChange={e => set('name', e.target.value)} required />
            </label>
            <div className="text-sm">
                Change photo
                <div className="flex items-center gap-2">
                    {photo && <img src={photo} alt="New photo" className="w-8 h-8 rounded-full object-cover" />}
                    <input type="file" aria-label="Change photo" accept="image/*" onChange={handlePhoto} className="file-input file-input-sm w-full" />
                </div>
            </div>
            {fields.map(field => <div key={field.key} className={field.wide ? 'sm:col-span-2' : ''}>{control(field)}</div>)}
            <div className="sm:col-span-2 flex gap-2">
                <button disabled={blocked} className="btn btn-neutral">{saving ? 'Saving...' : 'Save changes'}</button>
                <button type="button" className="btn" onClick={onClose}>Cancel</button>
            </div>
        </form>
    );
};

export default ProfileForm;
