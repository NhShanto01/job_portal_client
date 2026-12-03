import Lottie from 'lottie-react';
import regLottieData from '../../assets/lottie/register.json';
import SocialAuth from './SocialAuth';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../Hooks/useAuth';
import { toast } from '../../utils/format';

const Register = () => {
    const { createUser } = useAuth();
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        const { name, photoURL, email, password, role } = Object.fromEntries(new FormData(e.target));

        if (!/^(?=.*[A-Z])(?=.*\d).{6,}$/.test(password)) {
            Swal.fire({ icon: 'warning', title: 'Weak password', text: 'Use at least 6 characters with one uppercase letter and one number.' });
            return;
        }

        try {
            await createUser(email, password, { name, photoURL, role });
            Swal.fire(toast('success', 'Registration successful!'));
            navigate('/');
        } catch (error) {
            Swal.fire({ icon: 'error', title: 'Registration failed', text: error.message });
        }
    };

    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div className="text-center lg:text-left w-lg">
                    <Lottie animationData={regLottieData}></Lottie>
                </div>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <h1 className="ml-8 mt-4 text-5xl font-bold">Register now!</h1>
                    <div className="card-body">
                        <form onSubmit={handleRegister} className="fieldset">
                            <label className="label">Your Name</label>
                            <input type="text" name="name" className="input" placeholder="Your Name" required />
                            <label className="label">Photo URL</label>
                            <input type="url" name="photoURL" className="input" placeholder="Your Photo URL" required />
                            <label className="label">Email</label>
                            <input type="email" name="email" className="input" placeholder="Email" required />
                            <label className="label">Password</label>
                            <input type="password" name="password" className="input" placeholder="Password" required />
                            <div className='mt-5 mb-2 flex items-center gap-2'>
                                <input type="radio" name="role" value="Candidate" className="radio" defaultChecked />
                                <label>Candidate</label>
                            </div>
                            <div className='mb-5 flex items-center gap-2'>
                                <input type="radio" name="role" value="Recruiter" className="radio" />
                                <label>Recruiter</label>
                            </div>

                                                        <button className="btn btn-neutral mt-4">Register</button>
                        </form>
                        <SocialAuth />
                        <p className="text-xs text-gray-500 text-center">Google sign-up creates a Candidate account.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
