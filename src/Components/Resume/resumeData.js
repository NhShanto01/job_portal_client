export { splitList } from '../../utils/text';

export const SECTIONS = {
    experience: { title: 'Experience', fields: [['role', 'Job title'], ['company', 'Company'], ['period', 'Period (e.g. 2024 - Present)']] },
    education: { title: 'Education', fields: [['degree', 'Degree'], ['school', 'School / University'], ['period', 'Period']] },
    projects: { title: 'Projects', fields: [['name', 'Project name'], ['link', 'Link'], ['period', 'Tools used']] },
};

export const newItem = () => ({ id: crypto.randomUUID(), details: '' });

// starts from whatever the user has saved in the profile
export const emptyResume = (user) => {
    const profile = user.profile || {};
    return {
        fullName: user.displayName || '',
        headline: profile.headline || '',
        email: user.email || '',
        phone: profile.phone || '',
        address: profile.address || '',
        linkedin: profile.linkedin || '',
        github: profile.github || '',
        summary: profile.about || '',
        skills: profile.skills || '',
        languages: profile.languages || '',
        photo: '',
        experience: [newItem()],
        education: [{ ...newItem(), degree: profile.degree || '' }],
        projects: [newItem()],
    };
};

export const TEMPLATE_NAMES = ['Modern', 'Classic', 'Minimal', 'Creative', 'Executive'];
