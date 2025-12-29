import { io } from 'socket.io-client';

// port on which backend is running
export function connectWS() {
    return io('http://localhost:3000');
}
