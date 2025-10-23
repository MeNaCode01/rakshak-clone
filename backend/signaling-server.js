import express from 'express';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import cors from 'cors';

const app = express();
const server = http.createServer(app);

// Enable CORS for all origins
app.use(cors({
  origin: "*",
  methods: ["GET", "POST"]
}));

const io = new SocketIOServer(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Store active rooms and their participants
const rooms = new Map();

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Join a room
  socket.on('join-room', (roomId, userId) => {
    console.log(`User ${userId} joining room ${roomId}`);
    
    socket.join(roomId);
    socket.roomId = roomId;
    socket.userId = userId;

    // Add user to room
    if (!rooms.has(roomId)) {
      rooms.set(roomId, new Set());
    }
    rooms.get(roomId).add(userId);

    // Notify others in the room
    socket.to(roomId).emit('user-joined', userId);
    
    // Send list of existing users to the new user
    const existingUsers = Array.from(rooms.get(roomId)).filter(id => id !== userId);
    socket.emit('existing-users', existingUsers);

    console.log(`Room ${roomId} now has ${rooms.get(roomId).size} users`);
  });

  // Handle WebRTC signaling
  socket.on('offer', (data) => {
    console.log(`Offer from ${socket.userId} to ${data.target}`);
    socket.to(data.target).emit('offer', {
      offer: data.offer,
      sender: socket.userId
    });
  });

  socket.on('answer', (data) => {
    console.log(`Answer from ${socket.userId} to ${data.target}`);
    socket.to(data.target).emit('answer', {
      answer: data.answer,
      sender: socket.userId
    });
  });

  socket.on('ice-candidate', (data) => {
    console.log(`ICE candidate from ${socket.userId} to ${data.target}`);
    socket.to(data.target).emit('ice-candidate', {
      candidate: data.candidate,
      sender: socket.userId
    });
  });

  // Handle disconnection
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    
    if (socket.roomId && socket.userId) {
      const roomId = socket.roomId;
      const userId = socket.userId;
      
      // Remove user from room
      if (rooms.has(roomId)) {
        rooms.get(roomId).delete(userId);
        
        // Notify others that user left
        socket.to(roomId).emit('user-left', userId);
        
        // Clean up empty rooms
        if (rooms.get(roomId).size === 0) {
          rooms.delete(roomId);
        }
      }
    }
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Signaling server running on port ${PORT}`);
  console.log(`WebSocket server ready for WebRTC connections`);
});
