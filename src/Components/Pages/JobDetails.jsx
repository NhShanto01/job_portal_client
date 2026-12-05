import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { secureApi } from '../../api/client';
import ListState from '../Shared/ListState';
import Deadline from '../Shared/Deadline';
import SaveButton from '../Shared/SaveButton';
import ReportButton from '../Shared/ReportButton';
import useAuth from '../../Hooks/useAuth';
import { formatSalary } from '../../utils/format';
import { isFull, isJobClosed, limitOf } from '../../utils/deadline';
import { companyLink } from '../../utils/company';
import QuickApply from './QuickApply';
import useMyApplications from '../../Hooks/useMyApplications';
import ApplyBlocked from './ApplyBlocked';

const Details = ({ job }) => {
    const { user } = useAuth();
    const { data: applications = [], isLoading } = useMyApplications();
    const {
        _id,
        title,
        company,
        location,
        jobType,
        applicationDeadline,
        description,
        salaryRange,
        requirements,
        responsibilities,
        hr_email,
        hr_name,
        company_logo,
        closed
    } = job;

    const applyArea = () => {
        if (isJobClosed(job) && !user) return <ApplyBlocked />;
        if (isFull(job) && !user) return <ApplyBlocked full />;
        if (!user) {
            return (
                <Link to="/login" state={`/jobs/${_id}`} className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
                    Login to apply
                </Link>
            );
        }
        if (user.role !== 'Candidate') return <p className="text-gray-500">Only candidate accounts can apply.</p>;
        if (user.needsVerification) return <p className="text-gray-500">Verify your email to apply for this job.</p>;
        if (isLoading) return <span className="loading loading-ring loading-lg"></span>;
        if (applications.some(application => application.jobId === _id)) return <ApplyBlocked applied />;
        if (isJobClosed(job)) return <ApplyBlocked />;
        if (isFull(job)) return <ApplyBlocked full />;
        return (
            <>
            <Link to={`/jobApply/${_id}`} className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                Apply Now
            </Link>
            <QuickApply jobId={_id} title={title} />
            </>
        );
    };

    return (
        <div className="max-w-5xl mx-auto p-6 bg-white shadow-md rounded-xl my-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b pb-6 mb-6">
                <div className="flex items-center gap-4">
                    {company_logo && (
                        <img
                            src={company_logo}
                            alt="Company Logo"
                            className="w-20 h-20 rounded-xl object-cover border p-1"
                        />
                    )}
                    <div>
                        <h1 className="text-3xl font-bold">{title}</h1>
                        <p className="font-medium"><Link to={companyLink(company)} className="link">{company}</Link></p>
                        <p className="text-gray-500 text-sm">{location}</p>
                    </div>
                </div>
                <div className="text-right space-y-1">
                    <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                        {jobType}
                    </span>
                    <div className="text-sm text-gray-500">Deadline: <Deadline date={applicationDeadline} closed={closed} /></div>
                    <div className="text-sm text-gray-500">Applicants: {job.applicantsCount || 0} of {limitOf(job)}</div>
                </div>
            </div>

            {/* Description */}
            <div className="mb-6">
                <h2 className="text-xl font-semibold mb-2">Job Description</h2>
                <p className="text-gray-700 leading-relaxed">{description}</p>
            </div>

            {/* Responsibilities */}
            <div className="mb-6">
                <h2 className="text-xl font-semibold mb-2">Responsibilities</h2>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                    {Array.isArray(responsibilities) && responsibilities.map((rule, index) => (
                        <li key={index} className='px-2'>{rule}</li>
                    ))}
                </ul>
            </div>

            {/* Requirements */}
            <div className="mb-6">
                <h2 className="text-xl font-semibold mb-2">Requirements</h2>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                    {Array.isArray(requirements) && requirements.map((skill, index) => (
                        <li key={index} className='px-2'>{skill}</li>
                    ))}
                </ul>
            </div>



            {/* Salary + Contact */}
            <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="p-4 bg-blue-50 rounded-lg">
                    <h3 className="text-lg font-semibold">Salary Range</h3>
                    <p className="text-gray-700 mt-1">Salary: {formatSalary(salaryRange)}</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                    <h3 className="text-lg font-semibold">HR Contact</h3>
                    <p className="text-gray-700 mt-1">{hr_name}</p>
                    {hr_email
                        ? <p className="text-gray-500 text-sm">{hr_email}</p>
                        : <p className="text-gray-500 text-sm">{user ? 'Verify your email to see the address.' : 'Login to see the email address.'}</p>}
                </div>
            </div>
            {/* Apply Button */}
            <div className="mt-8">
                <div className="flex flex-wrap items-center gap-3">
                    {applyArea()}
                    <SaveButton jobId={_id} />
                    {user && !user.needsVerification && user.role !== 'Admin' && hr_email !== user.email && <ReportButton jobId={_id} />}
                </div>
            </div>
        </div >
    );
};

const JobDetails = () => {
    const { id } = useParams();
    const { user, loading } = useAuth();
    // sent with the login cookie, because signed-in users also get the HR email
    const { data: job, isError } = useQuery({
        queryKey: ['job-details', id, user?.email, user?.needsVerification],
        queryFn: async () => (await secureApi.get(`/jobs/${id}`)).data,
        enabled: !loading,
        retry: false,
    });

    if (isError) return <p className="text-center text-error my-16">This job could not be loaded. It may have been removed.</p>;
    if (!job) return <ListState isPending />;
    return <Details job={job} />;
};

export default JobDetails;
