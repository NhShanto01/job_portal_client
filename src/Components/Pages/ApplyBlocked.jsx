import { Link } from 'react-router-dom';

// shown in place of the apply button or form
const ApplyBlocked = ({ applied }) => (applied ? (
    <div role="status" className="alert alert-success">
        <span>You have already applied for this job.</span>
        <Link to="/dashboard/myApplications" className="link font-semibold">See my applications</Link>
    </div>
) : (
    <div role="status" className="alert alert-warning">
        <span>Applications are closed. The deadline for this job has passed.</span>
        <Link to="/all-jobs" className="link font-semibold">See open jobs</Link>
    </div>
));

export default ApplyBlocked;
