import { useState } from 'react';
import Swal from 'sweetalert2';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { readResume, saveBlob } from '../../utils/resumeFile';
import { toast } from '../../utils/format';

// the resume used for one click apply
const SavedResume = () => {
    const { user, refreshProfile } = useAuth();
    const axiosSecure = useAxiosSecure();
    const [busy, setBusy] = useState(false);
    const name = user.profile?.resumeName;

    const run = async (action, done) => {
        setBusy(true);
        try {
            await action();
            if (done) {
                await refreshProfile();
                Swal.fire(toast('success', done));
            }
        } catch (error) {
            Swal.fire({ icon: 'error', title: 'Resume', text: error.response?.data?.message || error.message });
        }
        setBusy(false);
    };

    const handleFile = async (e) => {
        const input = e.target;
        const file = input.files[0];
        if (!file) return;
        await run(async () => axiosSecure.put('/users/me/resume', { resume: await readResume(file) }), 'Resume saved');
        input.value = '';
    };

    return (
        <div className="mt-6 border-t border-base-300 pt-4">
            <h3 className="font-bold">Saved resume (for 1-click apply)</h3>
            <p className="text-sm text-gray-500">PDF up to 2 MB. Add your LinkedIn and GitHub above too.</p>
            {name && (
                <div className="flex flex-wrap items-center gap-3 mt-2">
                    <span className="font-medium break-all">{name}</span>
                    <button type="button" className="btn btn-xs" disabled={busy}
                        onClick={() => run(async () => saveBlob((await axiosSecure.get('/users/me/resume', { responseType: 'blob' })).data, name))}>Download</button>
                    <button type="button" className="btn btn-xs btn-error btn-outline" disabled={busy}
                        onClick={() => run(() => axiosSecure.delete('/users/me/resume'), 'Resume removed')}>Remove</button>
                </div>
            )}
            <input type="file" accept=".pdf,application/pdf" aria-label="Upload saved resume" onChange={handleFile} disabled={busy || user.needsVerification}
                className="file-input w-full max-w-md mt-2" />
        </div>
    );
};

export default SavedResume;
