import { v2 as cloudinary, UploadApiResponse } from "cloudinary";
import config from "../config";

cloudinary.config({
  cloud_name: config.cloudinary.cloud_name,
  api_key: config.cloudinary.api_key,
  api_secret: config.cloudinary.api_secret,
});

export const uploadToCloudinary = async (
  file: Express.Multer.File,
  folder?: string,
): Promise<UploadApiResponse> => {
  if (
    !config.cloudinary.cloud_name ||
    !config.cloudinary.api_key ||
    !config.cloudinary.api_secret
  ) {
    throw new Error(
      "Cloudinary configuration is missing. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.",
    );
  }

  const resourceType = file.mimetype.startsWith("video/")
    ? "video"
    : file.mimetype.startsWith("image/")
      ? "image"
      : "raw";

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        resource_type: resourceType,
        ...(folder ? { folder } : {}),
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else if (!result) {
          reject(new Error("Cloudinary upload returned no result"));
        } else {
          resolve(result);
        }
      },
    );

    uploadStream.end(file.buffer);
  });
};
