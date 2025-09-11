const express = require('express');
const http = require('http');
const mongoose = require('mongoose');
const cors = require('cors');
const socketHandler = require('./sockets/socketHandler');

const app = express();
const server = http.createServer(app);
const io = require('socket.io')(server, {
  cors: { origin: "http://localhost:3000" }
});

require('dotenv').config();

// Middleware
app.use(cors());
app.use(express.json());

// Auth Routes
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// Posts Routes
const postsRoutes = require('./routes/posts');
app.use('/api/posts', postsRoutes);

// Root route
app.get('/', (req, res) => {
  res.send("Social Platform API Running");
});

// Connect to DB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/socialdb')
  .then(() => console.log('✅ DB Connected'))
  .catch(err => console.log('❌ DB Error:', err));

// Socket.IO
socketHandler(io);

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});