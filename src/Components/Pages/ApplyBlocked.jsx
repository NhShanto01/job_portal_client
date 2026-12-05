import { Link } from 'react-router-dom';

// shown in place of the apply button or form
const ApplyBlocked = ({ applied, full }) => (applied ? (
    <div role="status" className="alert alert-success">
        <span>You have already applied for this job.</span>
        <Link to="/dashboard/myApplications" className="link font-semibold">See my applications</Link>
    </div>
) : (
    <div role="status" className="alert alert-warning">
        <span>{full ? 'Applicant limit reached.' : 'Applications are closed for this job.'}</span>
        <Link to="/all-jobs" className="link font-semibold">See open jobs</Link>
    </div>
));

export default ApplyBlocked;
