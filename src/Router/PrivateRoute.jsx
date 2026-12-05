import { Navigate, useLocation } from 'react-router-dom';
import useAuth from '../Hooks/useAuth';

// roles is optional. Without it any signed-in user may enter.
const PrivateRoute = ({ children, roles }) => {
    const { user, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return <div className="text-center my-16"><span className="loading loading-ring loading-xl"></span></div>;
    }
    if (!user) {
        return <Navigate to="/login" state={location.pathname} replace />;
    }
    if (roles && !roles.includes(user.role)) {
        return <p className="text-center text-error my-16">You do not have access to this page.</p>;
    }
    if (roles && user.needsVerification) {
        return <p className="text-center my-16">This page opens after you verify your email.</p>;
    }
    return children;
};

export default PrivateRoute;
