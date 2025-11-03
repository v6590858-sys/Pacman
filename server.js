const express = require('express');
const { TikTokLiveConnector } = require('tiktok-live-connector');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Reemplaza con tu Room ID de TikTok (de la URL de tu live, ej: https://www.tiktok.com/@usuario/live -> extrae el ID)
const tiktok = new TikTokLiveConnector({
    roomId: 'TU_ROOM_ID_AQUI'  // Obtén esto de TikTok Developer o inspeccionando la URL del live
});

tiktok.connect().then(() => {
    console.log('Conectado a TikTok Live');
}).catch(err => {
    console.error('Error conectando a TikTok:', err);
});

// Escucha eventos de regalos
tiktok.on('gift', (data) => {
    const userName = data.uniqueId;  // Nombre del usuario que envió el regalo
    const giftName = data.giftName;  // Nombre del regalo (ej: 'Rose', 'Diamonds')
    console.log(`Regalo recibido: ${userName} envió ${giftName}`);
    
    // Envía el evento al navegador via WebSockets
    io.emit('spawnGhost', { userName, giftName });
});

// Servir el archivo del juego (opcional, si quieres alojarlo aquí)
app.use(express.static('public'));  // Coloca el HTML del juego en una carpeta 'public'

// Inicia el servidor
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});