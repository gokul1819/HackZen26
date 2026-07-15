const cloudinary = require("cloudinary").v2;
const fs = require("fs");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadToCloud = async (file) => {
  try {
    const result = await cloudinary.uploader.upload(file.path, {
      folder: "hackzen26",
      resource_type: "auto",
      public_id: `${Date.now()}_${file.originalname.replace(/\.[^.]+$/, "")}`,
    });

    if (file.path && fs.existsSync(file.path)) {
      fs.unlinkSync(file.path);
    }

    return {
      fileName: file.originalname,
      fileUrl: result.secure_url,
      fileId: result.public_id,
    };
  } catch (err) {
    if (file.path && fs.existsSync(file.path)) {
      fs.unlinkSync(file.path);
    }
    throw err;
  }
};

module.exports = { uploadToCloud };
