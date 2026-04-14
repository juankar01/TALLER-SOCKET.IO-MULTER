
import express from 'express';

import fileRoutes from './routes/fileRoutes.js';
import chatRoutes from './routes/chatRoutes.js';

import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.json());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
    res.render("index"); // index.ejs
});
// Consumir variables de entorno
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads')); // servir archivos subidos
app.use('/api/files', fileRoutes);
app.use('/api/chat', chatRoutes);

export default app;