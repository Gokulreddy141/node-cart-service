// src/app.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const redisClient = require('./config/redis');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/cart/health', (req, res) => {
    res.status(200).json({ 
        message: 'Node.js Cart Service is running perfectly with Redis!',
        timestamp: new Date().toISOString()
    });
});

// ... existing code ...
app.get('/api/cart/health', (req, res) => {
    // ...
});

// ADD THIS LINE: Tell Express to send all /api/cart traffic to our new routes file
app.use('/api/cart', require('./routes/cartRoutes'));

const PORT = process.env.PORT || 5004;
// ... existing code ...

// Connect to Redis BEFORE starting the Express server
const startServer = async () => {
    try {
        await redisClient.connect();
        app.listen(PORT, () => {
            console.log(`🚀 Cart Service running on http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error('Failed to start server:', err);
    }
};

startServer();
