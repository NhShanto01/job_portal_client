import { useState } from 'react';
import { FaEdit } from 'react-icons/fa';
import useAuth from '../../Hooks/useAuth';
import Avatar from '../Shared/Avatar';
import ProfileForm from './ProfileForm';
import { fieldsFor } from './profileFields';
import { splitList } from '../../utils/text';
import SavedResume from './SavedResume';
import { Link } from 'react-router-dom';
import { companyLink } from '../../utils/company';

const Detail = ({ field, value }) => {
    let content = value;
    if (!value) content = <span className="text-gray-400">Not added yet</span>;
    else if (field.tags) {
        content = <span className="flex flex-wrap gap-1">{splitList(value).map(item => <span key={item} className="badge badge-outline h-auto">{item}</span>)}</span>;
    } else if (field.link) {
        // only web addresses become clickable
        content = /^https?:\/\//i.test(value) ? <a href={value} target="_blank" rel="noreferrer" className="link link-primary">{value}</a> : value;
    }
    return (
        <div className={field.wide ? 'sm:col-span-2' : ''}>
            <dt className="text-sm text-gray-500">{field.label}</dt>
            <dd className="font-medium whitespace-pre-line break-words">{content}</dd>
        </div>
    );
};

const Profile = () => {
    const { user } = useAuth();
    const [editing, setEditing] = useState(false);
    const profile = user.profile || {};

    return (
        <div>
            <h1 className="text-2xl font-bold">User Profile</h1>
            <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-xl my-6">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                    <Avatar src={user.photoURL} name={user.displayName} className="w-32 h-32 rounded-box border-2 text-4xl" />
                    <div className="flex-1 text-center md:text-left">
                        <h2 className="text-3xl font-bold">{user.displayName}</h2>
                        {profile.headline && <p className="font-medium">{profile.headline}</p>}
                        <p className="text-gray-600">{user.email}</p>
                        <p className="text-gray-600">User Role: {user.role}</p>
                        {user.role === 'Recruiter' && profile.company && <Link to={companyLink(profile.company)} className="link link-primary">View company page</Link>}
                    </div>
                    {!editing && (
                        // without the server there is nothing to save to
                        <button className="btn btn-neutral" disabled={!user.role} onClick={() => setEditing(true)}><FaEdit /> Edit Profile</button>
                    )}
                </div>
                <hr className="my-6 border-base-300" />
                {editing ? <ProfileForm onClose={() => setEditing(false)} /> : (
                    <dl className="grid sm:grid-cols-2 gap-4">
                        {fieldsFor(user.role).filter(field => field.key !== 'headline')
                            .map(field => <Detail key={field.key} field={field} value={profile[field.key]} />)}
                    </dl>
                )}
                {user.role === 'Candidate' && <SavedResume />}
            </div>
        </div>
    );
};

export default Profile;
