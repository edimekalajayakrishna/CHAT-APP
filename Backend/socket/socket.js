import { Server } from "socket.io";
import http from 'http';
import express from 'express';

const app = express()

const server = http.createServer(app)
const io = new Server(server, {
    cors: {
        origin: ['http://localhost:3001'],
        methods: ['GET', 'POST']
    }
});

const userSocketMap = {}; //{userId}:{socketId}

export const getReceiverSocketId=(receiverId)=>{
    return userSocketMap[receiverId];
}


io.on("connection", (socket) => {
    console.log("a user connected", socket.id)

    // get the authuser._id from frontend
    const userId = socket?.handshake.query?.userId;
    if (userId != "undefined") {
        userSocketMap[userId] = socket.id;
    }
    // to send event to connected users
    io.emit("getOnlineUsers", Object.keys(userSocketMap));

    // socket.on() is used to listen to the events can be used both on client and server
    socket.on("disconnect", () => {
        console.log("user disconnected", socket.id);
        delete userSocketMap[userId];
        // to send event to connected users after one user went offline
        io.emit("getOnlineUsers", Object.keys(userSocketMap))
    })
})

export { app, io, server }