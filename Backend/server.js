
require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const dns = require('dns');
const connectDB = require('./config/db');

dns.setServers(['8.8.8.8', '1.1.1.1']);

const app = express();
const errorHandler = require('./middleware/errorMiddleware');

// Middleware
app.use(helmet());
app.use(express.json());

// Task routes
app.use('/tasks', require('./routes/taskRoutes'));

// Error handling middleware
app.use(errorHandler);

// API route
app.get('/api', (req, res) => {
    console.log(res.getHeaders());
    res.send('Get API working successfully!');
});

// Server configuration
const PORT = 3000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on ${PORT}`);
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();
