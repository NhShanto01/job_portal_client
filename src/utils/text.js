export const splitList = (value) => value.split(/[,\n]/).map(item => item.trim()).filter(Boolean);
