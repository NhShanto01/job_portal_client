import React, { Suspense } from 'react';
import PageLoading from '../Components/Shared/PageLoading';
import { Outlet, useLocation } from 'react-router-dom';
import BackToTop from '../Components/Shared/BackToTop';
import Navbar from '../Components/Shared/Navbar';
import Footer from '../Components/Shared/Footer';
import VerifyEmail from '../Components/Shared/VerifyEmail';

const MainLayout = () => {
    const { pathname } = useLocation();

    return (
        <div className="max-w-7xl mx-auto px-4">
            <Navbar />
            <VerifyEmail />
            <Suspense fallback={<PageLoading />}><Outlet /></Suspense>
            <Footer />
            <BackToTop key={pathname} />
        </div>
    );
};

export default MainLayout;