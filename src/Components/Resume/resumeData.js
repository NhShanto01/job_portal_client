export const SECTIONS = {
    experience: { title: 'Experience', fields: [['role', 'Job title'], ['company', 'Company'], ['period', 'Period (e.g. 2024 - Present)']] },
    education: { title: 'Education', fields: [['degree', 'Degree'], ['school', 'School / University'], ['period', 'Period']] },
    projects: { title: 'Projects', fields: [['name', 'Project name'], ['link', 'Link'], ['period', 'Tools used']] },
};

export const newItem = () => ({ id: crypto.randomUUID(), details: '' });

export const emptyResume = (user) => ({
    fullName: user.displayName || '',
    headline: '',
    email: user.email || '',
    phone: '',
    address: '',
    linkedin: '',
    github: '',
    summary: '',
    skills: '',
    languages: '',
    photo: '',
    experience: [newItem()],
    education: [newItem()],
    projects: [newItem()],
});

export const splitList = (value) => value.split(/[,\n]/).map(item => item.trim()).filter(Boolean);

export const TEMPLATE_NAMES = ['Modern', 'Classic', 'Minimal', 'Creative', 'Executive'];
