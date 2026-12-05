import Swal from 'sweetalert2';
import { SECTIONS, newItem } from './resumeData';
import { toProfilePhoto } from '../../utils/image';
import { DEGREES, LANGUAGES, SKILLS } from '../../utils/options';
import SearchSelect from '../Shared/SearchSelect';

const BASIC = [['fullName', 'Full name'], ['headline', 'Professional title'], ['email', 'Email'], ['phone', 'Phone'], ['address', 'Address'], ['linkedin', 'LinkedIn'], ['github', 'GitHub / Portfolio']];

const ResumeForm = ({ data, onChange }) => {
    const set = (key, value) => onChange(previous => ({ ...previous, [key]: value }));
    const setItem = (section, id, key, value) => onChange(previous => ({
        ...previous,
        [section]: previous[section].map(item => item.id === id ? { ...item, [key]: value } : item),
    }));

    const handlePhoto = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        try {
            set('photo', await toProfilePhoto(file));
        } catch (error) {
            Swal.fire({ icon: 'warning', title: 'Photo not added', text: error.message });
        }
        e.target.value = '';
    };

    const field = (key, label) => (
        <label key={key} className="block text-sm">
            {label}
            <input className="input input-sm w-full" value={data[key]} onChange={e => set(key, e.target.value)} />
        </label>
    );
    const area = (key, label, placeholder) => (
        <label className="block text-sm">
            {label}
            <textarea className="textarea textarea-sm w-full" rows="3" placeholder={placeholder} value={data[key]} onChange={e => set(key, e.target.value)} />
        </label>
    );

    return (
        <div className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-2">{BASIC.map(([key, label]) => field(key, label))}</div>
            <div className="text-sm">
                Photo (optional)
                <div className="flex gap-2">
                    <input type="file" accept="image/*" onChange={handlePhoto} className="file-input file-input-sm w-full" />
                    {data.photo && <button type="button" className="btn btn-sm" onClick={() => set('photo', '')}>Remove</button>}
                </div>
            </div>
            {area('summary', 'Summary', 'Two or three lines about yourself')}
            <SearchSelect multiple label="Skills" placeholder="Search skills" options={SKILLS} value={data.skills} onChange={value => set('skills', value)} />
            <SearchSelect multiple label="Languages" placeholder="Search languages" options={LANGUAGES} value={data.languages} onChange={value => set('languages', value)} />

            {Object.entries(SECTIONS).map(([section, { title, fields }]) => (
                <fieldset key={section} className="border border-base-300 rounded-lg p-3 space-y-3">
                    <legend className="font-bold px-1">{title}</legend>
                    {data[section].map(item => (
                        <div key={item.id} className="space-y-2 border-b border-base-300 pb-3">
                            {fields.map(([key, label]) => key === 'degree' ? (
                                <SearchSelect key={key} label={label} placeholder="Search degree" options={DEGREES}
                                    value={item[key] || ''} onChange={value => setItem(section, item.id, key, value)} />
                            ) : (
                                <input key={key} aria-label={`${title}: ${label}`} placeholder={label} className="input input-sm w-full"
                                    value={item[key] || ''} onChange={e => setItem(section, item.id, key, e.target.value)} />
                            ))}
                            <textarea aria-label={`${title}: details`} placeholder="Details, one point per line" rows="3" className="textarea textarea-sm w-full"
                                value={item.details} onChange={e => setItem(section, item.id, 'details', e.target.value)} />
                            <button type="button" className="btn btn-xs btn-error btn-outline"
                                onClick={() => set(section, data[section].filter(other => other.id !== item.id))}>Remove</button>
                        </div>
                    ))}
                    <button type="button" className="btn btn-sm" onClick={() => set(section, [...data[section], newItem()])}>+ Add {title}</button>
                </fieldset>
            ))}
        </div>
    );
};

export default ResumeForm;
