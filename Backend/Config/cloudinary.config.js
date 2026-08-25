import { v2 as cloudinary } from "cloudinary";

// env is loaded by index.js before this is imported — no need to re-load dotenv here
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,   // fixed: was CLOD_NAME
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,   // fixed: was api_key duplicate + wrong env key
});

export default cloudinary;
