const socketHandler = (io) => {
  io.on('connection', (socket) => {
    console.log(`New client connected: ${socket.id}`);

    socket.on('joinRoom', (room) => {
      socket.join(room);
    });

    socket.on('updateLocation', (data) => {
      io.to(data.bookingId).emit('liveLocation', data);
    });

    socket.on('disconnect', () => {
      console.log(`Client disconnected: ${socket.id}`);
    });
  });
};

module.exports = socketHandler;