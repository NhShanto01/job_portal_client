import { useState } from 'react';
import Lottie from 'lottie-react';
import regLottieData from '../../assets/lottie/register.json';
import SocialAuth from './SocialAuth';
import Swal from 'sweetalert2';
import { authError } from '../../utils/authError';
import { Link, useNavigate } from 'react-router-dom';
import PasswordInput from '../Shared/PasswordInput';
import { toProfilePhoto } from '../../utils/image';
import useAuth from '../../Hooks/useAuth';

const Register = () => {
    const { createUser } = useAuth();
    const navigate = useNavigate();
    const [photo, setPhoto] = useState('');
    const [role, setRole] = useState('Candidate');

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

    const handleRegister = async (e) => {
        e.preventDefault();
        const { name, email, password } = Object.fromEntries(new FormData(e.target));

        if (!/^(?=.*[A-Z])(?=.*\d).{6,}$/.test(password)) {
            Swal.fire({ icon: 'warning', title: 'Weak password', text: 'Use at least 6 characters with one uppercase letter and one number.' });
            return;
        }

        try {
            await createUser(email, password, { name, photoURL: photo, role });
            Swal.fire({ icon: 'success', title: 'Registration successful!', text: `We sent a verification link to ${email}. Check your inbox and spam folder.` });
            navigate('/');
        } catch (error) {
            Swal.fire({ icon: 'error', title: 'Registration failed', text: authError(error) });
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
                            <input type="text" name="name" className="input w-full" placeholder="Your Name" required />
                            <label className="label">Your Photo (optional)</label>
                            <div className="flex items-center gap-3">
                                {photo && <img src={photo} alt="Selected" className="w-12 h-12 rounded-full object-cover" />}
                                <input type="file" accept="image/*" onChange={handlePhoto} className="file-input w-full" />
                            </div>
                            <label className="label">Email</label>
                            <input type="email" name="email" className="input w-full" placeholder="Email" required />
                            <label className="label">Password</label>
                            <PasswordInput name="password" placeholder="Password" autoComplete="new-password" required />
                            <div className='mt-5 mb-2 flex items-center gap-2'>
                                <input id="candidate" type="radio" name="role" className="radio" checked={role === 'Candidate'} onChange={() => setRole('Candidate')} />
                                <label htmlFor="candidate">Candidate</label>
                            </div>
                            <div className='mb-5 flex items-center gap-2'>
                                <input id="recruiter" type="radio" name="role" className="radio" checked={role === 'Recruiter'} onChange={() => setRole('Recruiter')} />
                                <label htmlFor="recruiter">Recruiter</label>
                            </div>

                            <button className="btn btn-neutral mt-4">Register</button>
                        </form>
                        <p className="text-center">
                            Already have an account? <Link to="/login" className="link link-primary">Login</Link>
                        </p>
                        <SocialAuth role={role} />
                        <p className="text-xs text-gray-500 text-center">A new Google account will be a {role}. Existing accounts keep their role.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
