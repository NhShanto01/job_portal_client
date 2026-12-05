import { Link } from 'react-router-dom';
import { formatSalary } from '../../utils/format';
import SaveButton from '../Shared/SaveButton';
import Deadline from '../Shared/Deadline';
import { isFull, isJobClosed } from '../../utils/deadline';
import { companyLink } from '../../utils/company';

const JobCard = ({ job }) => {
    const { _id, title, company, company_logo, requirements = [], description, location, salaryRange, applicationDeadline, closed } = job;

    return (
        <div className="card bg-base-100 shadow-lg transition-all duration-300 hover:scale-105 hover:bg-blue-50 my-6">
            <div className='flex items-center gap-4 p-2'>
                <figure>
                    <img className='w-16' src={company_logo} alt="Company Logo" />
                </figure>
                <div>
                    <h4 className='text-2xl font-semibold'><Link to={companyLink(company)} className='hover:underline'>{company}</Link></h4>
                    <p className='text-gray-600'>{location}</p>
                </div>
            </div>
            <hr className='mx-5' />
            <div className="card-body">
                <h2 className="card-title">{title}</h2>
                <p className="text-gray-700 line-clamp-3">{description}</p>
                {isJobClosed(job) && <p className="text-sm"><Deadline date={applicationDeadline} closed={closed} /></p>}
                <div className='flex gap-2 flex-wrap mt-2'>
                    {requirements.map((skill, index) => (
                        <span key={index} className='font-bold rounded-md text-sm px-1 text-blue-500 bg-blue-100'>{skill}</span>
                    ))}
                </div>
                <div className="card-actions flex flex-wrap justify-between items-center mt-auto pt-4">
                    <p className="font-semibold">Salary: {formatSalary(salaryRange)}</p>
                    <div className="flex gap-2 items-center">
                        <SaveButton jobId={_id} />
                        {isFull(job) ? (
                            <button type="button" className="btn" disabled>Apply</button>
                        ) : (
                            <Link to={`/jobs/${_id}`} className="btn border-blue-200 text-blue-600 hover:text-white hover:bg-blue-500">
                                Apply
                            </Link>
                        )}
                    </div>
                </div>
                {isFull(job) && <p className="text-sm font-semibold text-error text-right">Applicant limit reached</p>}
            </div>
        </div>
    );
};

export default JobCard;
