// src/repositories/cartRepository.js
const redisClient = require('../config/redis');

// The prefix we use to identify cart keys in Redis
const CART_PREFIX = 'cart:';

class CartRepository {
    
    // Fetch a cart by the User ID
    static async getCart(userId) {
        const data = await redisClient.get(`${CART_PREFIX}${userId}`);
        if (!data) return { userId, items: [], totalPrice: 0 };
        return JSON.parse(data);
    }

    // Save the entire cart to Redis
    static async saveCart(userId, cartData) {
        // We set the cart to expire after 7 days (604800 seconds)
        // This is a great feature of Redis - auto-cleaning abandoned carts!
        await redisClient.setEx(
            `${CART_PREFIX}${userId}`, 
            604800, 
            JSON.stringify(cartData)
        );
        return cartData;
    }

    // Delete the cart (used when checkout is completed)
    static async clearCart(userId) {
        await redisClient.del(`${CART_PREFIX}${userId}`);
    }
}

module.exports = CartRepository;