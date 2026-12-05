import { Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layout/MainLayout';
import Root from '../Components/Pages/Root';
import AllJobs from '../Components/Pages/AllJobs';
import Error from '../Components/Shared/Error';
import PageLoading from '../Components/Shared/PageLoading';
import PrivateRoute from './PrivateRoute';
import {
  AboutUs, AddJob, AllBlogs, AllUsers, CompanyPage, ContactUs, Dashboard, EditJob, ForgotPassword, JobApply, JobDetails,
  Login, ManageBlogs, ManageJobs, MyApplications, Overview, Recommended, Recruiters, Reports, MyPostedJobs, Profile, Register, ResumeBuilder, SavedJobs, ViewApplicants,
} from './pages';

const only = (role, page) => <PrivateRoute roles={[role]}>{page}</PrivateRoute>;

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <Error />,
    children: [
      { path: '/', element: <Root /> },
      { path: '/all-jobs', element: <AllJobs /> },
      { path: '/all-blogs', element: <AllBlogs /> },
      { path: '/about', element: <AboutUs /> },
      { path: '/contact-us', element: <ContactUs /> },
      { path: '/company', element: <CompanyPage /> },
      { path: '/jobs/:id', element: <JobDetails /> },
      { path: '/jobApply/:id', element: only('Candidate', <JobApply />) },
      { path: '/viewApplicants/:job_id', element: only('Recruiter', <ViewApplicants />) },
      { path: 'register', element: <Register /> },
      { path: 'login', element: <Login /> },
      { path: 'forgot-password', element: <ForgotPassword /> },
    ],
  },
  {
    path: '/dashboard',
    element: <Suspense fallback={<PageLoading />}><PrivateRoute><Dashboard /></PrivateRoute></Suspense>,
    errorElement: <Error />,
    children: [
      { index: true, element: <Profile /> },
      { path: 'all-users', element: only('Admin', <AllUsers />) },
      { path: 'overview', element: <PrivateRoute roles={['Admin', 'Recruiter']}><Overview /></PrivateRoute> },
      { path: 'recruiters', element: only('Admin', <Recruiters />) },
      { path: 'reports', element: only('Admin', <Reports />) },
      { path: 'blogs', element: only('Admin', <ManageBlogs />) },
      { path: 'manage-jobs', element: only('Admin', <ManageJobs />) },
      { path: 'editJob/:id', element: only('Recruiter', <EditJob />) },
      { path: 'resume', element: only('Candidate', <ResumeBuilder />) },
      { path: 'myApplications', element: only('Candidate', <MyApplications />) },
      { path: 'recommended', element: only('Candidate', <Recommended />) },
      { path: 'saved-jobs', element: only('Candidate', <SavedJobs />) },
      { path: 'addJob', element: only('Recruiter', <AddJob />) },
      { path: 'myPostedJobs', element: only('Recruiter', <MyPostedJobs />) },
    ],
  },
]);

export default router;
