import { splitList } from './text';
import { isFull, isJobClosed } from './deadline';

const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// whole words only, so that Java does not match JavaScript and C does not match C++
const hasWord = (text, word) => new RegExp(`(^|[^a-z0-9+#.])${escape(word)}($|[^a-z0-9+#])`).test(text);

// compares a job's requirements with a candidate's skills
export const matchJob = (job, skillText) => {
    const skills = splitList(skillText || '').map(skill => skill.toLowerCase());
    const requirements = (job.requirements || []).filter(Boolean);
    const matched = requirements.filter(requirement => {
        const wanted = requirement.toLowerCase().trim();
        return skills.some(skill => skill === wanted || hasWord(wanted, skill) || hasWord(skill, wanted));
    });
    return { matched, percent: requirements.length ? Math.round((matched.length / requirements.length) * 100) : 0 };
};

// open jobs not yet applied to that share at least one skill, best first
export const recommend = (jobs, skillText, appliedIds) => jobs
    .filter(job => !isJobClosed(job) && !isFull(job) && !appliedIds.has(job._id))
    .map(job => ({ job, ...matchJob(job, skillText) }))
    .filter(entry => entry.matched.length)
    .sort((a, b) => b.percent - a.percent || b.matched.length - a.matched.length);
