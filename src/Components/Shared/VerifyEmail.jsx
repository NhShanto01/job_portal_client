import { useState } from 'react';
import Swal from 'sweetalert2';
import useAuth from '../../Hooks/useAuth';
import { toast } from '../../utils/format';

// a reminder shown until the signed-in user has opened the link in the verification email
const VerifyEmail = () => {
    const { user, resendVerification, checkVerification } = useAuth();
    const [busy, setBusy] = useState(false);

    if (!user?.needsVerification) return null;

    const run = async (action) => {
        setBusy(true);
        try {
            await action();
        } catch (error) {
            const wait = error.code === 'auth/too-many-requests' || error.response?.status === 429;
            Swal.fire(toast('error', wait ? 'Please wait a few minutes and try again' : 'Something went wrong. Try again.'));
        }
        setBusy(false);
    };

    const handleResend = () => run(async () => {
        await resendVerification();
        Swal.fire(toast('success', 'Verification email sent'));
    });

    const handleCheck = () => run(async () => {
        const done = await checkVerification();
        Swal.fire(done ? toast('success', 'Email verified') : toast('info', 'Not verified yet. Open the link in the email first.'));
    });

    return (
        <div role="alert" className="alert alert-warning my-3 flex flex-wrap justify-between">
            <span>Verify your email to apply or post jobs. Open the link sent to <strong>{user.email}</strong> (check spam too).</span>
            <span className="flex gap-2">
                <button type="button" className="btn btn-sm" disabled={busy} onClick={handleResend}>Send again</button>
                <button type="button" className="btn btn-sm btn-neutral" disabled={busy} onClick={handleCheck}>I have verified</button>
            </span>
        </div>
    );
};

export default VerifyEmail;
