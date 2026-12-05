import { lazy } from 'react';

// each of these is downloaded the first time it is opened
export const Register = lazy(() => import('../Components/Pages/Register'));
export const Login = lazy(() => import('../Components/Pages/Login'));
export const ForgotPassword = lazy(() => import('../Components/Pages/ForgotPassword'));
export const JobDetails = lazy(() => import('../Components/Pages/JobDetails'));
export const JobApply = lazy(() => import('../Components/Pages/JobApply'));
export const AllBlogs = lazy(() => import('../Components/Pages/AllBlogs'));
export const AboutUs = lazy(() => import('../Components/Shared/AboutUs'));
export const ContactUs = lazy(() => import('../Components/Shared/ContactUs'));
export const ViewApplicants = lazy(() => import('../Components/Pages/ViewApplicants'));
export const Dashboard = lazy(() => import('../Components/Dashboard/Dashboard'));
export const Profile = lazy(() => import('../Components/Dashboard/Profile'));
export const AllUsers = lazy(() => import('../Components/Dashboard/AllUsers'));
export const ManageJobs = lazy(() => import('../Components/Dashboard/ManageJobs'));
export const SavedJobs = lazy(() => import('../Components/Dashboard/SavedJobs'));
export const ResumeBuilder = lazy(() => import('../Components/Resume/ResumeBuilder'));
export const MyApplications = lazy(() => import('../Components/Pages/MyApplications'));
export const AddJob = lazy(() => import('../Components/Pages/AddJob'));
export const EditJob = lazy(() => import('../Components/Pages/EditJob'));
export const MyPostedJobs = lazy(() => import('../Components/Pages/MyPostedJobs'));
export const Overview = lazy(() => import('../Components/Dashboard/Overview'));
export const Recruiters = lazy(() => import('../Components/Dashboard/Recruiters'));
export const Reports = lazy(() => import('../Components/Dashboard/Reports'));
export const ManageBlogs = lazy(() => import('../Components/Dashboard/ManageBlogs'));
export const CompanyPage = lazy(() => import('../Components/Pages/CompanyPage'));
export const Recommended = lazy(() => import('../Components/Dashboard/Recommended'));
