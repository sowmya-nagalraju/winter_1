
require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const dns = require('dns');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorMiddleware');

dns.setServers(['8.8.8.8', '1.1.1.1']);

const app = express();

app.use(
    cors({
        origin: 'http://localhost:5173',
        credentials: true,
    }),
);

app.use(helmet());

app.use(express.json());

// Read cookies from incoming requests
app.use(cookieParser());

// Routes
app.use('/auth', require('./routes/authRoutes'));
app.use('/tasks', require('./routes/taskRoutes'));
app.use('/api', require('./routes/uploadRoutes'));
app.use('/ai', require('./routes/aiRoutes'))

app.get('/api', (req, res) => {
    console.log(res.getHeaders());
    res.send('Get API working successfully!');
});

// Error handler should be last
app.use(errorHandler);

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
