// some imported records store numbers as { $numberInt: "..." }
export const getNumber = (val) => Number(val?.$numberInt ?? val?.$numberDouble ?? val) || 0;

export const minSalary = (salaryRange) => getNumber(salaryRange?.min);

export const formatSalary = (salaryRange) =>
    `${getNumber(salaryRange?.min).toLocaleString()} - ${getNumber(salaryRange?.max).toLocaleString()} ${salaryRange?.currency?.toUpperCase() || ''}`;

export const JOB_TYPES = ['Full-Time', 'Intern', 'Remote', 'Hybrid'];

export const CATEGORIES = ['Engineering', 'Marketing', 'Finance', 'Development', 'Designer'];

export const toast = (icon, title) => ({ position: 'top-end', icon, title, showConfirmButton: false, timer: 1500 });
