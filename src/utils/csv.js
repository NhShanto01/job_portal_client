import { saveBlob } from './resumeFile';

const cell = (value) => {
    let text = String(value ?? '');
    // a spreadsheet would run text that starts like a formula
    if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
    return `"${text.replaceAll('"', '""')}"`;
};

// the mark at the start tells Excel the file is UTF-8, so Bangla text stays readable
export const downloadCsv = (name, header, rows) => {
    const body = [header, ...rows].map(row => row.map(cell).join(',')).join('\r\n');
    saveBlob(new Blob(['\uFEFF', body], { type: 'text/csv;charset=utf-8' }), name);
};
