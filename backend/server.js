import express from 'express';
import { createServer } from 'node:http';
import { Server } from "socket.io";

const app = express();
const server = createServer(app);
const io = new Server(server, {
    cors: {
        origin:'http://localhost:5173',
    }
});

const ROOM = 'group';

app.get('/', (req, res) => {
  res.send('<h1>Hello world</h1>');
});

// socket integration
io.on('connection', (socket) => {
    console.log('a user connected',socket.id);

    socket.on('joinRoom',async (userName) => {
        console.log(`${userName} is joining the group`);

        await socket.join(ROOM);

        // broadcast
        socket.to(ROOM).emit('roomNotice', userName);
    });

    socket.on('chatMessage', (msg) => {
        socket.to(ROOM).emit('chatMessage', msg);
    });

    socket.on('typing', (userName) => {
        socket.to(ROOM).emit('typing', userName);
    });

    socket.on('stopTyping', (userName) => {
        socket.to(ROOM).emit('stopTyping', userName);
    });

    return () => {
        socket.current.off('joinRoom');
        socket.current.off('roomNotice');
        socket.current.off('chatMessage');
        socket.current.off('typing');
        socket.current.off('stopTyping');
    };
});

server.listen(3000, () => {
  console.log('server running at http://localhost:3000');
});