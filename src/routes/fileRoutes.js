import express from "express";
import { uploadFile, getFiles } from "../controllers/fileController.js";
import { uploadSingle, handleUpload } from "../middlewares/uploadMiddleware.js";

const router = express.Router();

router.get('/', getFiles);
router.post('/', handleUpload(uploadSingle), uploadFile);

export default router;