const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.get("/", (req, res) => {
  res.send(`
  <!DOCTYPE html>
  <html>
  <head>
    <title>Online Chess</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        text-align: center;
        background: #111;
        color: white;
      }
      #messages {
        height: 200px;
        overflow-y: auto;
        border: 1px solid #444;
        margin: 20px auto;
        width: 80%;
        padding: 10px;
      }
    </style>
  </head>
  <body>
    <h1>Online Chess Server Running ♟️</h1>

    <p>Players Connected: <span id="count">0</span></p>

    <div id="messages"></div>

    <input id="msg" placeholder="Chat message">
    <button onclick="send()">Send</button>

    <script src="/socket.io/socket.io.js"></script>

    <script>
      const socket = io();

      socket.on("count", count => {
        document.getElementById("count").innerText = count;
      });

      socket.on("chat", msg => {
        document.getElementById("messages").innerHTML +=
          "<div>" + msg + "</div>";
      });

      function send() {
        const text = document.getElementById("msg").value;
        socket.emit("chat", text);
        document.getElementById("msg").value = "";
      }
    </script>
  </body>
  </html>
  `);
});

let players = 0;

io.on("connection", socket => {
  players++;
  io.emit("count", players);

  socket.on("chat", msg => {
    io.emit("chat", msg);
  });

  socket.on("disconnect", () => {
    players--;
    io.emit("count", players);
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("Running on port", PORT);
});
