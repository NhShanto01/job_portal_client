import { useRef } from 'react';
import Lottie from 'lottie-react';
import loginLottieData from '../../assets/lottie/login.json';
import SocialAuth from './SocialAuth';
import { useLocation, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import useAuth from '../../Hooks/useAuth';
import { toast } from '../../utils/format';

const Login = () => {
    const { loginUser, resetPassword } = useAuth();
    const navigate = useNavigate();
    const from = useLocation().state || '/';
    const emailRef = useRef(null);

    const handleLogin = async (e) => {
        e.preventDefault();
        const { email, password } = Object.fromEntries(new FormData(e.target));
        try {
            await loginUser(email, password);
            Swal.fire(toast('success', 'Login Successfully!'));
            navigate(from, { replace: true });
        } catch (error) {
            Swal.fire({ icon: 'error', title: 'Login failed', text: error.message });
        }
    };

    const handleForgotPassword = async () => {
        const email = emailRef.current.value;
        if (!email) return Swal.fire({ icon: 'info', title: 'Type your email first' });
        try {
            await resetPassword(email);
            Swal.fire({ icon: 'success', title: 'Check your email', text: 'If an account exists, a reset link has been sent.' });
        } catch (error) {
            Swal.fire({ icon: 'error', title: 'Could not send the email', text: error.message });
        }
    };

    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div className="text-center lg:text-left w-md">
                    <Lottie animationData={loginLottieData}></Lottie>
                </div>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <h1 className="ml-8 mt-4 text-5xl font-bold">Login now!</h1>
                    <div className="card-body">
                        <form onSubmit={handleLogin} className="fieldset">
                            <label className="label">Email</label>
                            <input ref={emailRef} type="email" name="email" className="input" placeholder="Email" required />
                            <label className="label">Password</label>
                            <input type="password" name="password" className="input" placeholder="Password" required />
                            <div><button type="button" onClick={handleForgotPassword} className="link link-hover">Forgot password?</button></div>
                            <button className="btn btn-neutral mt-4">Login</button>
                        </form>
                        <SocialAuth />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;