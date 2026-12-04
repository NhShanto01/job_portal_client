import { useState } from 'react';

const Picture = ({ src, name, className }) => {
    const [failed, setFailed] = useState(false);

    if (!src || failed) {
        return (
            <span className={`inline-flex shrink-0 items-center justify-center bg-gray-500 text-white font-bold ${className}`}>
                {(name || '?').trim().substring(0, 2).toUpperCase()}
            </span>
        );
    }
    // no-referrer: Google sometimes refuses profile pictures requested from another site
    return <img src={src} alt={name || 'User'} referrerPolicy="no-referrer" onError={() => setFailed(true)} className={`shrink-0 object-cover ${className}`} />;
};

// shows the photo, or the initials when there is no photo or it cannot be loaded
const Avatar = ({ src, name, className = 'w-10 h-10 rounded-full' }) =>
    <Picture key={src} src={src} name={name} className={className} />;

export default Avatar;
