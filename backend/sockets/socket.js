
module.exports = (io) => {
  io.on('connection', (socket) => {
    socket.on('subscribe', (orderId) => {
      socket.join(orderId);
    });
  });
};
