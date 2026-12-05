import { isJobClosed } from '../../utils/deadline';

const Deadline = ({ date, closed }) => (
    <>
        {date}
        {isJobClosed({ closed, applicationDeadline: date }) && <span className="badge badge-error badge-sm ml-2">Closed</span>}
    </>
);

export default Deadline;
