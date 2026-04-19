// src/config/redis.js
const { createClient } = require('redis');

const redisClient = createClient({
    url: process.env.REDIS_URI
});

redisClient.on('error', (err) => console.error('❌ Redis Client Error', err));
redisClient.on('connect', () => console.log('📦 Redis Connected Successfully!'));

// Export the un-connected client so we can connect it in app.js
module.exports = redisClient;