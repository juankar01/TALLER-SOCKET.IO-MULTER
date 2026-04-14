import { createServer } from 'http';
import app from './src/app.js';
import { initSocket } from './src/config/socket.js';
import mongoose from "mongoose";
import { registerChatEvents } from './src/controllers/chatController.js';

const httpServer = createServer(app);
const io = initSocket(httpServer);

io.on('connection', (socket) => {
    registerChatEvents(socket);
});

const PORT = process.env.PORT || 3000;

mongoose.connect("mongodb://127.0.0.1:27017/multerDB")
    .then(() => console.log("Mongo conectado"))
    .catch(err => console.error("Error Mongo:", err));
httpServer.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});