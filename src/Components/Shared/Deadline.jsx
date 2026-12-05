import { isClosed } from '../../utils/deadline';

const Deadline = ({ date }) => (
    <>
        {date}
        {isClosed(date) && <span className="badge badge-error badge-sm ml-2">Closed</span>}
    </>
);

export default Deadline;
