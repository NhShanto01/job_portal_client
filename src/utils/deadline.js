// deadlines are saved as yyyy-mm-dd and a job stays open until the end of that day in Bangladesh
export const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' }).format(new Date());

export const isClosed = (deadline) => /^\d{4}-\d{2}-\d{2}$/.test(deadline) && deadline < today();

// closed by the recruiter, or past its deadline
export const isJobClosed = (job) => !!job.closed || isClosed(job.applicationDeadline);

// every job takes a limited number of applicants; jobs saved without a number take the default
export const DEFAULT_LIMIT = 100;
export const limitOf = (job) => job.applicantLimit || DEFAULT_LIMIT;
export const isFull = (job) => (job.applicantsCount || 0) >= limitOf(job);
