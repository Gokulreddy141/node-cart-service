// src/models/Cart.js
const mongoose = require('mongoose');

// Define the shape of a single item in the cart
const cartItemSchema = new mongoose.Schema({
    productId: {
        type: String, // This will eventually match the Guids from your .NET service!
        required: true
    },
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    quantity: {
        type: Number,
        required: true,
        min: 1,
        default: 1
    }
});

// Define the shape of the cart itself
const cartSchema = new mongoose.Schema({
    userId: {
        type: String, // To identify whose cart this is
        required: true,
        unique: true
    },
    items: [cartItemSchema], // Embeds the items inside the cart document
    totalPrice: {
        type: Number,
        required: true,
        default: 0.00
    }
}, { timestamps: true }); // Automatically adds createdAt and updatedAt dates

module.exports = mongoose.model('Cart', cartSchema);