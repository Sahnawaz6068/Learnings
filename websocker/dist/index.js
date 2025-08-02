"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ws_1 = require("ws");
const wss = new ws_1.WebSocketServer({ port: 8080 });
let userCount = 0;
wss.on("connection", (socket) => {
    console.log("New user connected to server");
    userCount = userCount + 1;
    console.log("User connecteed:");
    console.log(userCount);
    socket.on("message", (message) => {
        console.log("message received: " + message.toString());
        setTimeout(() => {
            socket.send(message.toString() + ":sent from the server");
            console.log("papa");
        }, 500);
    });
});
// console.log("Wss");
