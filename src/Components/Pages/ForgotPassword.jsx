import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Swal from 'sweetalert2';
import { authError } from '../../utils/authError';
import useAuth from '../../Hooks/useAuth';

const ForgotPassword = () => {
    const { resetPassword } = useAuth();
    // the login page passes along whatever email was already typed
    const [email, setEmail] = useState(useLocation().state?.email || '');
    const [sending, setSending] = useState(false);
    const [sentTo, setSentTo] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSending(true);
        try {
            await resetPassword(email);
            setSentTo(email);
        } catch (error) {
            Swal.fire({ icon: 'error', title: 'Could not send the email', text: authError(error) });
        }
        setSending(false);
    };

    return (
        <div className="hero bg-base-200 min-h-[70vh]">
            <div className="card bg-base-100 w-full max-w-sm shadow-2xl">
                <div className="card-body">
                    <h1 className="text-3xl font-bold">Forgot password?</h1>
                    <p className="text-gray-600">Enter your account email and we will send you a link to set a new password.</p>
                    <form onSubmit={handleSubmit} className="fieldset">
                        <label className="label">Email</label>
                        <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="input w-full" placeholder="Email" required />
                        <button disabled={sending} className="btn btn-neutral mt-4">
                            {sending ? 'Sending...' : sentTo ? 'Send again' : 'Send reset link'}
                        </button>
                    </form>
                    {sentTo && (
                        <p role="status" className="alert alert-success">
                            If an account exists for {sentTo}, a reset link has been sent. Check your inbox and spam folder.
                        </p>
                    )}
                    <Link to="/login" className="link text-center">← Back to Login</Link>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
