import React, { Suspense, useContext, useEffect, useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import PageLoading from '../Shared/PageLoading';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import AuthContext from '../../Context/AuthContext';
import { IoMdExit } from 'react-icons/io';
import VerifyEmail from '../Shared/VerifyEmail';
import NotificationBell from '../Shared/NotificationBell';
import ThemeToggle from '../Shared/ThemeToggle';
import BackToTop from '../Shared/BackToTop';
import ApprovalNotice from '../Shared/ApprovalNotice';

const Dashboard = () => {
  const { user, loading, logOutUser } = useContext(AuthContext);
  const { pathname } = useLocation();
  // on phones and tablets the menu is hidden until asked for; it belongs to the page it was opened on
  const [openedOn, setOpenedOn] = useState(null);
  const menuOpen = openedOn === pathname;
  const closeMenu = () => setOpenedOn(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e) => { if (e.key === 'Escape') setOpenedOn(null); };
    // a wider screen shows the menu anyway
    const wide = window.matchMedia('(min-width: 1024px)');
    const handleWide = () => { if (wide.matches) setOpenedOn(null); };
    document.addEventListener('keydown', handleKey);
    wide.addEventListener('change', handleWide);
    // the page behind the open menu does not scroll
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      wide.removeEventListener('change', handleWide);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLogout = () => {
    logOutUser()
      .then(() => {
        console.log('User logged out');
      })
      .catch(error => {
        console.error('Error logging out:', error);
      });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-blue-900 font-semibold">Loading Dashboard...</p>
      </div>
    );
  }

  const userRole = user.role; // 'recruiter' 'candidate' 'admin'
  const isAdmin = userRole === 'Admin';
  const isCandidate = userRole === 'Candidate';
  const isRecruiter = userRole === 'Recruiter';

  const linkClass = ({ isActive }) =>
    `block px-3 py-2 rounded-md ${isActive
      ? 'bg-white text-blue-900 font-semibold'
      : 'text-white hover:bg-white hover:text-blue-900'
    }`;

  return (
    <div className="flex flex-col lg:flex-row lg:h-screen lg:overflow-hidden">
      {menuOpen && <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={closeMenu} aria-hidden="true" />}

      {/* Dashboard Sidebar: slides in on small screens, always there on wide ones */}
      <div id="dashboard-menu"
        className={`keep-light fixed inset-y-0 left-0 z-50 w-64 max-w-[80vw] overflow-y-auto bg-blue-900 flex flex-col transition-all duration-200
          lg:static lg:z-auto lg:max-w-none lg:shrink-0 lg:h-full lg:visible lg:translate-x-0
          ${menuOpen ? 'visible translate-x-0' : 'invisible -translate-x-full'}`}>
        <button type="button" onClick={closeMenu} aria-label="Close menu" className="lg:hidden self-end m-2 mb-0 p-2 text-white cursor-pointer">
          <FaTimes size={20} />
        </button>
        {/* Sidebar Menu; choosing a link closes it, also the link of the current page */}
        <ul className="menu w-full flex-nowrap p-4 flex-grow" onClick={e => { if (e.target.closest('a')) closeMenu(); }}>
          {/* Admin Routes */}
          {isAdmin && (
            <>
              <li className="my-2">
                <NavLink to="/dashboard" end className={linkClass}>
                  Profile
                </NavLink>
              </li>
              <li className="my-2">
                <NavLink to="/dashboard/overview" className={linkClass}>
                  Overview
                </NavLink>
              </li>
              <li className="my-2">
                <NavLink to="/dashboard/all-users" className={linkClass}>
                  All Users
                </NavLink>
              </li>
              <li className="my-2">
                <NavLink to="/dashboard/manage-jobs" className={linkClass}>
                  Manage Jobs
                </NavLink>
              </li>
              <li className="my-2">
                <NavLink to="/dashboard/recruiters" className={linkClass}>
                  Recruiter Approval
                </NavLink>
              </li>
              <li className="my-2">
                <NavLink to="/dashboard/reports" className={linkClass}>
                  Reported Jobs
                </NavLink>
              </li>
              <li className="my-2">
                <NavLink to="/dashboard/blogs" className={linkClass}>
                  Manage Blogs
                </NavLink>
              </li>
            </>
          )}

          {/* Candidate Routes */}
          {isCandidate && (
            <>
              <li className="my-2">
                <NavLink to="/dashboard" end className={linkClass}>
                  Profile
                </NavLink>
              </li>
              <li className="my-2">
                <NavLink to="/dashboard/resume" className={linkClass}>
                  Resume Builder
                </NavLink>
              </li>
              <li className="my-2">
                <NavLink to="/dashboard/myApplications" className={linkClass}>
                  My Applications
                </NavLink>
              </li>
              <li className="my-2">
                <NavLink to="/dashboard/recommended" className={linkClass}>
                  Recommended
                </NavLink>
              </li>
              <li className="my-2">
                <NavLink to="/dashboard/saved-jobs" className={linkClass}>
                  Saved Jobs
                </NavLink>
              </li>
            </>
          )}

          {/* Recruiter Routes */}
          {isRecruiter && (
            <>
              <li className="my-2">
                <NavLink to="/dashboard" end className={linkClass}>
                  Profile
                </NavLink>
              </li>
              <li className="my-2">
                <NavLink to="/dashboard/overview" className={linkClass}>
                  Overview
                </NavLink>
              </li>
              <li className="my-2">
                <NavLink to="/dashboard/addJob" className={linkClass}>
                  Add Jobs
                </NavLink>
              </li>
              <li className="my-2">
                <NavLink to="/dashboard/myPostedJobs" className={linkClass}>
                  My Posted Jobs
                </NavLink>
              </li>
            </>
          )}

          <hr className="text-white my-3" />

          {/* Common Navigation */}
          <li className="my-2">
            <NavLink to="/" className={linkClass}>
              Home
            </NavLink>
          </li>
          <li className="my-2">
            <NavLink to="/all-jobs" className={linkClass}>
              All Jobs
            </NavLink>
          </li>
          <li className="my-2">
            <NavLink to="/about" className={linkClass}>
              About
            </NavLink>
          </li>
          <li className="my-2">
            <NavLink to="/contact-us" className={linkClass}>
              Contact Us
            </NavLink>
          </li>
        </ul>

        {/* Logout Button at Bottom */}
        <button
          onClick={handleLogout}
          className="mt-auto m-4 flex items-center gap-2 text-white font-bold cursor-pointer"
        >
          <IoMdExit size={20} />
          Logout
        </button>
      </div>


      {/* Dashboard Content */}
      {/* the key starts every page from the top */}
      <div key={pathname} data-scroll-root className="flex-1 min-w-0 p-4 lg:overflow-y-auto">
        {!userRole && (
          <p className="alert alert-warning mb-4">Could not load your account from the server. Check that it is running, then reload.</p>
        )}
        {/* a top bar that stays in reach on small screens */}
        <div className="sticky top-0 z-30 -mx-4 -mt-4 mb-4 px-2 py-2 flex items-center gap-2 bg-base-100 border-b border-base-300 lg:static lg:m-0 lg:p-0 lg:border-0">
          <button type="button" onClick={() => setOpenedOn(pathname)} className="btn btn-ghost btn-square lg:hidden"
            aria-label="Open menu" aria-expanded={menuOpen} aria-controls="dashboard-menu">
            <FaBars size={20} />
          </button>
          <span className="font-bold lg:hidden">Dashboard</span>
          <div className="ml-auto flex items-center"><ThemeToggle /><NotificationBell /></div>
        </div>
        <VerifyEmail />
        <ApprovalNotice />
        <Suspense fallback={<PageLoading />}><Outlet /></Suspense>
      </div>
      <BackToTop key={`top:${pathname}`} />
    </div>
  );
};

export default Dashboard;
