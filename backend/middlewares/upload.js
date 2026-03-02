import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "./cloudinary.js";

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "contracts",
    resource_type: "auto" // allows ANY file type
  }
});

const upload = multer({ storage });
export default upload;
