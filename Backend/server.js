
require('dotenv').config({quiet: true});

const express = require('express');
const helmet = require('helmet');
const dns = require('dns');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorMiddleware');
const http = require('http');
const { Server } = require('socket.io');

dns.setServers(['8.8.8.8', '1.1.1.1']);

const app = express();

app.use(
    cors({
        origin: [
            'http://localhost:5173',
            'https://winter-1.vercel.app',
        ],
        credentials: true,
    }),
);

app.use(helmet());

app.use(express.json());

app.use(cookieParser());

// Routes
app.use('/auth', require('./routes/authRoutes'));
app.use('/tasks', require('./routes/taskRoutes'));
app.use('/api', require('./routes/uploadRoutes'));
app.use('/ai', require('./routes/aiRoutes'));

app.get('/api', (req, res) => {
    console.log(res.getHeaders());
    res.send('Get API working successfully!');
});

// Error handler
app.use(errorHandler);

const PORT = 3000;

const startServer = async () => {
    try {
        await connectDB();

        const server = http.createServer(app);

        const io = new Server(server, {
    cors: {
        origin: 'https://winter-1.vercel.app',
        credentials: true,
    },
});

        // Initialize authenticated one-to-one chat
        require('./sockets/chatSocket')(io);

        io.on("connection", (socket) => {
            console.log("user connected");
            console.log("Socket Id:", socket.id);

            socket.on("disconnect", () => {
                console.log("user disconnected");
            });
        });

        io.on("connection", (socket) => {
            socket.on('send_message', (message) => {
                console.log('Message received:', message);
            });
        });

        io.on("connection", (socket) => {
            socket.emit('welcome', "greeting from server to client");
        });

        io.on("connection", (socket) => {
            socket.on('send_message', (message) => {
                io.emit('receive_message', message);
            });
        });

        server.listen(PORT, () => {
            console.log(`Server running on ${PORT}`);
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};


if (require.main === module) {
    startServer();
}
module.exports = app;