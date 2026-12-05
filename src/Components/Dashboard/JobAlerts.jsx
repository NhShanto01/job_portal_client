import { useState } from 'react';
import Swal from 'sweetalert2';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { CATEGORIES, toast } from '../../utils/format';

const JobAlerts = () => {
    const { user, refreshProfile } = useAuth();
    const axiosSecure = useAxiosSecure();
    const [chosen, setChosen] = useState(user.profile?.alerts || []);
    const [saving, setSaving] = useState(false);

    const flip = (category) => setChosen(previous => previous.includes(category)
        ? previous.filter(item => item !== category)
        : [...previous, category]);

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await axiosSecure.put('/users/me/alerts', { categories: chosen });
            await refreshProfile();
            Swal.fire(toast('success', 'Job alerts saved'));
        } catch (error) {
            Swal.fire(toast('error', error.response?.data?.message || 'Could not save'));
        }
        setSaving(false);
    };

    return (
        <form onSubmit={handleSave} className="card bg-base-100 border border-base-300 p-4 mb-4">
            <h2 className="font-bold">Job alerts</h2>
            <p className="text-sm text-gray-500">Get a notification when a new job is posted in:</p>
            <div className="flex flex-wrap gap-4 my-3">
                {CATEGORIES.map(category => (
                    <label key={category} className="flex items-center gap-2">
                        <input type="checkbox" className="checkbox checkbox-sm" checked={chosen.includes(category)} onChange={() => flip(category)} />
                        {category}
                    </label>
                ))}
            </div>
            <button className="btn btn-sm btn-neutral self-start" disabled={saving}>Save alerts</button>
        </form>
    );
};

export default JobAlerts;
