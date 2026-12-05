import { useState } from 'react';
import Swal from 'sweetalert2';
import { toLogo } from '../../utils/image';
import { CATEGORIES, getNumber, JOB_TYPES, toast } from '../../utils/format';
import { isClosed, limitOf, today } from '../../utils/deadline';

const CURRENCIES = ['BDT', 'USD', 'EUR', 'INR'];

// an older job may hold a value that is no longer in the list: keep it selectable
const withCurrent = (list, current) => (current && !list.includes(current) ? [current, ...list] : list);

// the form for both adding and editing a job. `job` holds the starting values.
const JobForm = ({ job = {}, hrEmail, submitLabel, onSubmit }) => {
    const [logo, setLogo] = useState('');
    const [saving, setSaving] = useState(false);
    const preview = logo || job.company_logo;
    const currency = job.salaryRange?.currency?.toUpperCase();

    const handleLogo = async (e) => {
        const input = e.target;
        const file = input.files[0];
        if (!file) return setLogo('');
        try {
            setLogo(await toLogo(file));
        } catch (error) {
            input.value = '';
            setLogo('');
            Swal.fire({ icon: 'warning', title: 'Logo not added', text: error.message });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        if (form.elements.logo.files.length && !logo) return Swal.fire(toast('info', 'Please wait for the logo to load'));
        const { min, max, currency: money, ...values } = Object.fromEntries(new FormData(form));
        delete values.logo;
        delete values.hr_email;
        values.applicantLimit = Number(values.applicantLimit);
        values.salaryRange = { min: Number(min), max: Number(max), currency: money };
        values.requirements = values.requirements.split('\n');
        values.responsibilities = values.responsibilities.split('\n');
        // without a new logo the saved one stays
        if (logo) values.company_logo = logo;

        setSaving(true);
        await onSubmit(values);
        setSaving(false);
    };

    const select = (name, label, list) => (
        <select defaultValue={list.current || ''} className="select w-full" name={name} required>
            <option value="" disabled>{label}</option>
            {withCurrent(list.options, list.current).map(item => <option key={item}>{item}</option>)}
        </select>
    );
    const input = (name, label, props) => (
        <fieldset className="fieldset p-4">
            <label className="label">{label}</label>
            <input name={name} className="input w-full" placeholder={label} defaultValue={job[name]} required {...props} />
        </fieldset>
    );
    const area = (name, label, placeholder, value) => (
        <fieldset className="fieldset p-4">
            <label className="label">{label}</label>
            <textarea name={name} className="textarea w-full" rows="4" placeholder={placeholder} defaultValue={value} required />
        </fieldset>
    );

    return (
        <div className="card-body">
            <form onSubmit={handleSubmit} className="fieldset mx-auto w-full max-w-4xl border-2 p-4 rounded-lg shadow-lg">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                    {input('title', 'Job Title')}
                    {input('company', 'Company Name')}
                    <fieldset className="fieldset p-4">
                        <label className="label">Company Logo{job.company_logo && ' (choose a file only to change it)'}</label>
                        <div className="flex items-center gap-3">
                            {preview && <img src={preview} alt="Company logo" className="w-12 h-12 rounded border object-contain" />}
                            <input type="file" name="logo" accept="image/*" onChange={handleLogo} className="file-input w-full" required={!job.company_logo} />
                        </div>
                    </fieldset>
                    <fieldset className="fieldset p-4">
                        <label className="label">Job Field</label>
                        {select('category', 'Pick a Job Field', { options: CATEGORIES, current: job.category })}
                    </fieldset>
                    <fieldset className="fieldset p-4">
                        <label className="label">Job Type</label>
                        {select('jobType', 'Pick a Job Type', { options: JOB_TYPES, current: job.jobType })}
                    </fieldset>
                    {/* an already passed date may stay while other details are edited */}
                    {input('applicationDeadline', 'Application Deadline', { type: 'date', min: isClosed(job.applicationDeadline) ? undefined : today() })}
                    {input('applicantLimit', 'Applicant Limit (no more applications after this many)',
                        { type: 'number', min: 1, max: 10000, step: 1, defaultValue: limitOf(job) })}
                    {input('location', 'Job Location')}
                    {input('hr_name', 'Company HR Name')}
                    {input('hr_email', 'Company HR Email', { type: 'email', defaultValue: hrEmail, readOnly: true })}
                    {area('description', 'Job Description', 'Job Description', job.description)}
                    {area('requirements', 'Job Requirements', 'Put each requirement in a new line', job.requirements?.join('\n'))}
                    {area('responsibilities', 'Job Responsibilities', 'Put each responsibility in a new line', job.responsibilities?.join('\n'))}
                </div>
                <p className="px-4">Salary Range</p>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 px-4 mb-4">
                    <input type="number" min="0" name="min" className="input w-full" placeholder="Min" required
                        defaultValue={job.salaryRange ? getNumber(job.salaryRange.min) : ''} />
                    <input type="number" min="0" name="max" className="input w-full" placeholder="Max" required
                        defaultValue={job.salaryRange ? getNumber(job.salaryRange.max) : ''} />
                    {select('currency', 'Pick a Currency', { options: CURRENCIES, current: currency })}
                </div>
                <button disabled={saving} className="btn btn-neutral mt-4">{submitLabel}</button>
            </form>
        </div>
    );
};

export default JobForm;
