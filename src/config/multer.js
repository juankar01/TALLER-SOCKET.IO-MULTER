import multer from 'multer';
import path from 'path';

// Configuración de almacenamiento de Multer
export function storage() {
    return multer.diskStorage({
        destination: function (req, file, cb) {
            cb(null, 'uploads/'); // carpeta donde se guardarán los archivos
        },
        filename: function (req, file, cb) {
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
            cb(null, uniqueSuffix + path.extname(file.originalname)); // nombre único para cada archivo
        }
    });
}

// Filtro para aceptar solo ciertos tipos de archivos
export function fileFilter(req, file, cb) {
    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Tipo de archivo no permitido'), false);
    };
};

export const upload = multer({ storage: storage(), fileFilter })