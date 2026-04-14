import multer from 'multer';
import { upload } from "../config/multer.js";

export const uploadSingle = upload.single('file');
export const uploadMultiple = upload.array('files', 5);

export const handleUpload = (multerFn) => (req, res, next) => {
    multerFn(req, res, (err) => {
        if (err instanceof multer.MulterError) {
            return res.status(400).json({ error: `Error de Multer: ${err.message}` });
        }
        if (err) {
            return res.status(400).json({ error: err.message });
        }
        next();
    });
};

export default { uploadSingle, uploadMultiple, handleUpload };