// src/routes/cartRoutes.js
const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');

// Define our three main cart endpoints
router.get('/:userId', cartController.getCart);
router.post('/:userId/items', cartController.addItem);
router.delete('/:userId', cartController.clearCart);

module.exports = router;