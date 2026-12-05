const SIZE = 256;

const readImage = async (file) => {
    if (!file.type.startsWith('image/')) throw new Error('Please choose an image file.');
    if (file.size > 10 * 1024 * 1024) throw new Error('The image must be smaller than 10 MB.');
    return createImageBitmap(file).catch(() => {
        throw new Error('This image format is not supported. Use JPG, PNG or WEBP.');
    });
};

// draws on a white square and returns a small JPEG as a data URL
const toSquare = async (file, fit) => {
    const image = await readImage(file);
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = SIZE;
    const context = canvas.getContext('2d');
    context.fillStyle = '#fff';
    context.fillRect(0, 0, SIZE, SIZE);
    const scale = fit(SIZE / image.width, SIZE / image.height);
    const width = image.width * scale;
    const height = image.height * scale;
    context.drawImage(image, (SIZE - width) / 2, (SIZE - height) / 2, width, height);
    image.close();
    return canvas.toDataURL('image/jpeg', 0.8);
};

// a profile photo fills the square and is cropped
export const toProfilePhoto = (file) => toSquare(file, Math.max);

// a logo is shown whole
export const toLogo = (file) => toSquare(file, Math.min);

// a blog cover keeps its shape and is made at most 800 pixels wide
export const toCover = async (file) => {
    const image = await readImage(file);
    const scale = Math.min(1, 800 / image.width, 800 / image.height);
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(image.width * scale);
    canvas.height = Math.round(image.height * scale);
    const context = canvas.getContext('2d');
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    image.close();
    const result = canvas.toDataURL('image/jpeg', 0.75);
    // very detailed pictures are squeezed a bit more
    return result.length < 440000 ? result : canvas.toDataURL('image/jpeg', 0.5);
};
