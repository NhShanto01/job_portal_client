import { DEGREES, LANGUAGES, SKILLS } from '../../utils/options';
import { LINK_RULES } from '../../utils/links';

const website = { test: (value) => /^https?:\/\/[^\s]+\.[^\s]+$/i.test(value), hint: 'https://your-site.com' };

const COMMON = [
    { key: 'headline', label: 'Professional title', max: 100 },
    { key: 'phone', label: 'Phone', max: 30, type: 'tel' },
    { key: 'address', label: 'Address', max: 200 },
    { key: 'linkedin', label: 'LinkedIn', max: 200, link: LINK_RULES.linkedin },
    { key: 'about', label: 'About me', max: 1000, area: true, wide: true },
];

const BY_ROLE = {
    Candidate: [
        { key: 'github', label: 'GitHub', max: 200, link: LINK_RULES.github },
        { key: 'degree', label: 'Education (degree)', max: 200, options: DEGREES, wide: true },
        { key: 'skills', label: 'Skills', max: 2000, options: SKILLS, tags: true, wide: true },
        { key: 'languages', label: 'Languages', max: 500, options: LANGUAGES, tags: true, wide: true },
    ],
    Recruiter: [
        { key: 'company', label: 'Company name', max: 100 },
        { key: 'designation', label: 'Designation', max: 100 },
        { key: 'website', label: 'Company website', max: 200, link: website },
        { key: 'companyAddress', label: 'Company address', max: 200, wide: true },
        { key: 'companyAbout', label: 'About the company (shown on the company page)', max: 2000, area: true, wide: true },
    ],
};

export const fieldsFor = (role) => [...COMMON, ...(BY_ROLE[role] || [])];
