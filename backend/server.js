// backend/server.js
const http = require("http");
const { Server } = require("socket.io");
const app = require("./app");

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

// make io retrievable from req.app.get('io')
app.set("io", io);

server.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});
