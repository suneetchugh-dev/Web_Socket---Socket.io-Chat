const path = require("path");
const express = require("express");
const http = require("http");

const app = express();
const server = http.createServer(app);
const { Server } = require("socket.io");
const io = new Server(server);

// serve static files from project root (index.html, script.js, style.css)
app.use(express.static(path.join(__dirname)));

// basic socket.io chat handlers
io.on("connection", (socket) => {
  console.log("client connected:", socket.id);

  socket.on("chat message", (msg) => {
    // broadcast to all other clients and also echo back if desired
    socket.broadcast.emit("chat message", msg);
  });

  socket.on("disconnect", () => {
    console.log("client disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
