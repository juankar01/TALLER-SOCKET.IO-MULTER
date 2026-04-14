import File from "../models/File.js";
import { getIO } from "../config/socket.js";

export const uploadFile = async (req, res) => {
    try {
        console.log("FILE:", req.file);

        if (!req.file) {
            return res.status(400).json({ error: 'No se recibió ningún archivo' });
        }

        const data = {
            originalname: req.file.originalname,
            filename: req.file.filename,
            path: req.file.path,
            size: req.file.size,
            mimetype: req.file.mimetype
        };

        console.log("DATA A GUARDAR:", data); // 🔥 CLAVE

        const newFile = await File.create(data);

        getIO().emit('file-uploaded', {
            id: newFile._id,
            name: newFile.originalname,
            url: `/uploads/${newFile.filename}`,
        });

        return res.status(201).json({
            message: 'Archivo subido correctamente',
            file: newFile
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: error.message });
    }
};

export const getFiles = async (req, res) => {
    try {
        const files = await File.find().sort({ createdAt: -1 });
        res.json(files);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export default { uploadFile, getFiles };