const cloudinary = require('cloudinary').v2;
const fs = require('fs/promises');
const path = require('path');

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

const uploadToCloudinary = async (localFilePath, filename) => {
    try {
        return await cloudinary.uploader.upload(localFilePath, {
            folder: 'Maxgold',
            public_id: path.parse(filename).name
        });
    } finally {
        await fs.unlink(localFilePath).catch(() => {});  // borra el archivo temporal
    }
};

const deleteFromCloudinary = async (publicId) => {
    return cloudinary.uploader.destroy(publicId);
};

module.exports = { uploadToCloudinary, deleteFromCloudinary };