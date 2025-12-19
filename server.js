const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// Socket.io connection
io.on('connection', (socket) => {
    console.log('Yeni istifadəçi qoşuldu:', socket.id);

    // İstifadəçidən mesaj gəldikdə
    socket.on('newMessage', (data) => {
        console.log('Yeni mesaj:', data);
        // Bütün admin panellərinə mesajı göndər
        io.emit('messageReceived', data);
    });

    // Admin login
    socket.on('adminLogin', () => {
        console.log('Admin daxil oldu:', socket.id);
    });

    socket.on('disconnect', () => {
        console.log('İstifadəçi ayrıldı:', socket.id);
    });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server işə salındı: http://localhost:${PORT}`);
});
