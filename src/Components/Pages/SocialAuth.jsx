import { FaGoogle } from 'react-icons/fa';
import Swal from 'sweetalert2';
import { authError } from '../../utils/authError';
import { useLocation, useNavigate } from 'react-router-dom';
import useAuth from '../../Hooks/useAuth';
import { toast } from '../../utils/format';

const SocialAuth = ({ role }) => {
    const { loginWithGoogle } = useAuth();
    const navigate = useNavigate();
    const from = useLocation().state || '/';

    const handleGoogleSignIn = async () => {
        try {
            await loginWithGoogle(role);
            Swal.fire(toast('success', 'Google Login Successfully!'));
            navigate(from, { replace: true });
        } catch (error) {
            Swal.fire({ icon: 'error', title: 'Google sign-in failed', text: authError(error) });
        }
    };

    return (
        <div className='m-4'>
            <div className="divider">OR</div>
            <button type="button" onClick={handleGoogleSignIn} className="btn w-full shadow-md">
                <FaGoogle />
                Google
            </button>
        </div>
    );
};

export default SocialAuth;