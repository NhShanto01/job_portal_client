import { useState } from 'react';
import Swal from 'sweetalert2';
import useAuth from '../../Hooks/useAuth';
import { waitingApproval } from '../../utils/approval';
import { toast } from '../../utils/format';

const ApprovalNotice = () => {
    const { user, refreshProfile } = useAuth();
    const [busy, setBusy] = useState(false);

    if (!waitingApproval(user)) return null;
    const rejected = user.profile.approval === 'rejected';

    const handleCheck = async () => {
        setBusy(true);
        try {
            const profile = await refreshProfile();
            if (profile.approval === 'pending') Swal.fire(toast('info', 'Still waiting for approval'));
        } catch {
            Swal.fire(toast('error', 'Could not check. Try again.'));
        }
        setBusy(false);
    };

    return (
        <div role="alert" className={`alert my-3 flex flex-wrap justify-between ${rejected ? 'alert-error' : 'alert-info'}`}>
            <span>{rejected
                ? 'Your recruiter account is not approved to post or edit jobs. Contact the site admin.'
                : 'Your recruiter account is waiting for admin approval. You can post jobs after that.'}</span>
            <button type="button" className="btn btn-sm" disabled={busy} onClick={handleCheck}>Check again</button>
        </div>
    );
};

export default ApprovalNotice;
