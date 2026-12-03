import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { secureApi } from '../api/client';
import useAuth from './useAuth';

const useAxiosSecure = () => {
    const { logOutUser } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const id = secureApi.interceptors.response.use(
            response => response,
            async error => {
                // 401 means the login session is no longer valid
                if (error.response?.status === 401) {
                    await logOutUser();
                    navigate('/login');
                }
                return Promise.reject(error);
            }
        );
        return () => secureApi.interceptors.response.eject(id);
    }, [logOutUser, navigate]);

    return secureApi;
};

export default useAxiosSecure;
