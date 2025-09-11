// sockets/socketHandler.js
const socketHandler = (io) => {
  const chatRooms = {};

  io.on('connection', (socket) => {
    console.log('🔌 User connected:', socket.id);

    socket.on('join-room', (roomId) => {
      socket.join(roomId);
      console.log(`User joined room: ${roomId}`);
    });

    socket.on('send-message', (data) => {
      io.to(data.roomId).emit('receive-message', data);
    });

    socket.on('disconnect', () => {
      console.log('👤 User disconnected');
    });
  });
};

module.exports = socketHandler;