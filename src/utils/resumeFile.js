const MAX_BYTES = 2 * 1024 * 1024;

const toBase64 = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = () => reject(new Error('Could not read the file.'));
    reader.readAsDataURL(file);
});

// checks the picked file and prepares it for sending
export const readResume = async (file) => {
    if (!/\.pdf$/i.test(file.name)) throw new Error('Only PDF files are accepted.');
    if (file.size > MAX_BYTES) throw new Error('The file must be 2 MB or smaller.');
    if (await file.slice(0, 5).text() !== '%PDF-') throw new Error('This file is not a real PDF.');
    return { name: file.name, data: await toBase64(file) };
};

export const saveBlob = (blob, name) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
};
