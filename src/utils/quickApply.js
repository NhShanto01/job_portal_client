import { LINK_RULES } from './links';

// what one click apply would send, or null while the profile is incomplete
export const quickDetails = (profile) => {
    const { linkedin = '', github = '', resumeName } = profile || {};
    if (!resumeName || !LINK_RULES.linkedin.test(linkedin) || !LINK_RULES.github.test(github)) return null;
    return { linkedin, github, resumeName };
};
