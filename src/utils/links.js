const parse = (value) => {
    try {
        const url = new URL(value.trim());
        return ['http:', 'https:'].includes(url.protocol) ? url : null;
    } catch {
        return null;
    }
};

// these check the shape of the link, not whether the page really exists
export const LINK_RULES = {
    linkedin: {
        label: 'LinkedIn URL',
        example: 'https://www.linkedin.com/in/your-name',
        test: (value) => {
            const url = parse(value);
            return !!url && /^([a-z]{2,3}\.)?linkedin\.com$/.test(url.hostname) && /^\/in\/[^/]+\/?$/.test(url.pathname);
        },
    },
    github: {
        label: 'GitHub URL',
        example: 'https://github.com/your-username',
        test: (value) => {
            const url = parse(value);
            return !!url && /^(www\.)?github\.com$/.test(url.hostname) && /^\/[a-z\d](?:[a-z\d-]{0,38})(\/[\w.-]+)?\/?$/i.test(url.pathname);
        },
    },
};
