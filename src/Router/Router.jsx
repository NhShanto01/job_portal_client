import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layout/MainLayout';
import Root from '../Components/Pages/Root';
import Register from '../Components/Pages/Register';
import Login from '../Components/Pages/Login';
import JobDetails from '../Components/Pages/JobDetails';
import PrivateRoute from './PrivateRoute';
import JobApply from '../Components/Pages/JobApply';
import MyApplications from '../Components/Pages/MyApplications';
import AddJob from '../Components/Pages/AddJob';
import MyPostedJobs from '../Components/Pages/MyPostedJobs';
import ViewApplicants from '../Components/Pages/ViewApplicants';
import AllJobs from '../Components/Pages/AllJobs';
import Dashboard from '../Components/Dashboard/Dashboard';
import AllUsers from '../Components/Dashboard/AllUsers';
import Error from '../Components/Shared/Error';
import Profile from '../Components/Dashboard/Profile';
import AboutUs from '../Components/Shared/AboutUs';
import ContactUs from '../Components/Shared/ContactUs';
import AllBlogs from '../Components/Pages/AllBlogs';
import ResumeBuilder from '../Components/Resume/ResumeBuilder';
import ForgotPassword from '../Components/Pages/ForgotPassword';
import { publicApi } from '../api/client';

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
      {
        path: '/jobs/:id',
        element: <PrivateRoute><JobDetails /></PrivateRoute>,
        loader: async ({ params }) => (await publicApi.get(`/jobs/${params.id}`)).data,
        hydrateFallbackElement: <div className="text-center my-16"><span className="loading loading-ring loading-xl"></span></div>,
      },
      { path: '/jobApply/:id', element: only('Candidate', <JobApply />) },
      { path: '/viewApplicants/:job_id', element: only('Recruiter', <ViewApplicants />) },
      { path: 'register', element: <Register /> },
      { path: 'login', element: <Login /> },
      { path: 'forgot-password', element: <ForgotPassword /> },
    ],
  },
  {
    path: '/dashboard',
    element: <PrivateRoute><Dashboard /></PrivateRoute>,
    errorElement: <Error />,
    children: [
      { index: true, element: <Profile /> },
      { path: 'all-users', element: only('Admin', <AllUsers />) },
      { path: 'resume', element: only('Candidate', <ResumeBuilder />) },
      { path: 'myApplications', element: only('Candidate', <MyApplications />) },
      { path: 'addJob', element: only('Recruiter', <AddJob />) },
      { path: 'myPostedJobs', element: only('Recruiter', <MyPostedJobs />) },
    ],
  },
]);

export default router;
