// deadlines are saved as yyyy-mm-dd and a job stays open until the end of that day in Bangladesh
export const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' }).format(new Date());

export const isClosed = (deadline) => /^\d{4}-\d{2}-\d{2}$/.test(deadline) && deadline < today();
