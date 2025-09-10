const express = require("express");
const app = express();
const http = require("http");
const server = http.createServer(app);
const io = require("socket.io")(server, {
  cors: {
    origin:"*"
  }
});

const APP_CONFIG = require("./configs/app");
require("./configs/express")(app);
require("./routes")(app, io);
io.on('connection', (socket) => { 
});
server.listen(APP_CONFIG.port, () => {
  console.log(`Server is running on port ${APP_CONFIG.port}.`);
});