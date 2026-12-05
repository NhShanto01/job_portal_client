import { FaComments } from 'react-icons/fa';

const ChatButton = ({ unread, onClick }) => (
    <button type="button" className="btn btn-sm btn-outline" onClick={onClick}>
        <FaComments /> Chat
        {unread > 0 && <span className="badge badge-error badge-sm">{unread}</span>}
    </button>
);

export default ChatButton;
