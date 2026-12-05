import { useState } from 'react';
import { FaBookmark, FaRegBookmark } from 'react-icons/fa';
import useSavedJobs from '../../Hooks/useSavedJobs';

// a bookmark toggle, shown to candidates only
const SaveButton = ({ jobId, className = '' }) => {
    const { canSave, isSaved, toggle } = useSavedJobs();
    const [busy, setBusy] = useState(false);

    if (!canSave) return null;
    const on = isSaved(jobId);

    const handleClick = async () => {
        setBusy(true);
        await toggle(jobId);
        setBusy(false);
    };

    return (
        <button type="button" onClick={handleClick} disabled={busy} aria-pressed={on} title={on ? 'Remove from saved jobs' : 'Save this job'}
            className={`btn btn-sm ${on ? 'btn-primary' : 'btn-outline'} ${className}`}>
            {on ? <FaBookmark /> : <FaRegBookmark />} {on ? 'Saved' : 'Save'}
        </button>
    );
};

export default SaveButton;
