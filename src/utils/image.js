const SIZE = 256;

// crops the picked picture to a small square JPEG, returned as a data URL
export const toProfilePhoto = async (file) => {
    if (!file.type.startsWith('image/')) throw new Error('Please choose an image file.');
    if (file.size > 10 * 1024 * 1024) throw new Error('The image must be smaller than 10 MB.');

    const image = await createImageBitmap(file).catch(() => {
        throw new Error('This image format is not supported. Use JPG, PNG or WEBP.');
    });
    const side = Math.min(image.width, image.height);
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = SIZE;
    const context = canvas.getContext('2d');
    context.fillStyle = '#fff';
    context.fillRect(0, 0, SIZE, SIZE);
    context.drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, SIZE, SIZE);
    image.close();
    return canvas.toDataURL('image/jpeg', 0.8);
};
