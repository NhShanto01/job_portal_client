import { Link } from 'react-router-dom';

// one number of the overview; a link when there is somewhere to go
const Tile = ({ label, value, note, to }) => {
    const body = (
        <>
            <p className="text-sm">{label}</p>
            <p className="text-3xl font-bold">{value}</p>
            {note && <p className="text-xs text-gray-500">{note}</p>}
        </>
    );
    const style = 'card bg-base-100 border border-base-300 p-4';
    return to ? <Link to={to} className={`${style} hover:border-blue-400`}>{body}</Link> : <div className={style}>{body}</div>;
};

export default Tile;
