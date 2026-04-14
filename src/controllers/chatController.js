import Message from "../models/Message.js";
import { getIO } from "../config/socket.js";

export const registerChatEvents = (socket) => {
    console.log(`Cliente conectado: ${socket.id}`);

    socket.on('joinRoom', (room) => {
        socket.join(room);
        socket.emit('joined', { room });
        console.log(`${socket.id} se unió a la sala: ${room}`);
    });

    socket.on('send-message', async ({ room, text, user }) => {
        try {
            const msg = await Message.create({ room, text, user });
            // Emitir a todos en la sala
            getIO().to(room).emit('new-message', msg);
        } catch (err) {
            socket.emit('error', { message: err.message });
        }
    });
    socket.on('disconnect', () => {
        console.log(`Cliente desconectado: ${socket.id}`);
    });
};

export default { registerChatEvents };