
require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const dns = require('dns');
const cors = require('cors');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorMiddleware');

dns.setServers(['8.8.8.8', '1.1.1.1']);

const app = express();

app.use(helmet());

app.use(cors());

app.use(express.json());

app.use('/tasks', require('./routes/taskRoutes'))
app.use('/api',require('./routes/uploadRoutes'))


app.get('/api', (req, res) => {
    console.log(res.getHeaders());
    res.send('Get API working successfully!');
});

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
