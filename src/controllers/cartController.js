// src/controllers/cartController.js
const CartRepository = require('../repositories/cartRepository');

exports.getCart = async (req, res) => {
    try {
        const { userId } = req.params;
        const cart = await CartRepository.getCart(userId);
        res.status(200).json(cart);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching cart', error: error.message });
    }
};

exports.addItem = async (req, res) => {
    try {
        const { userId } = req.params;
        const { productId, name, price, quantity } = req.body;

        // 1. Fetch the existing cart
        const cart = await CartRepository.getCart(userId);

        // 2. Check if the item already exists in the cart
        const existingItemIndex = cart.items.findIndex(item => item.productId === productId);

        if (existingItemIndex > -1) {
            // Update quantity if it exists
            cart.items[existingItemIndex].quantity += quantity;
        } else {
            // Add new item if it doesn't
            cart.items.push({ productId, name, price, quantity });
        }

        // 3. Recalculate total price
        cart.totalPrice = cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);

        // 4. Save back to Redis
        await CartRepository.saveCart(userId, cart);

        res.status(200).json(cart);
    } catch (error) {
        res.status(500).json({ message: 'Error adding item', error: error.message });
    }
};

exports.clearCart = async (req, res) => {
    try {
        const { userId } = req.params;
        await CartRepository.clearCart(userId);
        res.status(200).json({ message: 'Cart cleared successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error clearing cart', error: error.message });
    }
};