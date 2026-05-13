// src/routes/orderRoutes.js

// Frameworks Layer
// Hindi: Express.js Routes. Yeh decide karte hain ki kaunsa URL kis Controller function ko call karega.

const express = require('express');
const router = express.Router();
const OrderController = require('../controllers/OrderController');
const MemoryOrderRepository = require('../database/MemoryOrderRepository');

// Dependency Injection setup
// Hum Controller ko banate waqt usko Repository dete hain.
// Is tarah controller ko pata nahi hota ki database kya hai, woh sirf interface janta hai.
const memoryRepository = new MemoryOrderRepository();
const orderController = new OrderController(memoryRepository);

// Setup Route
router.post('/buy', orderController.buyProduct);

module.exports = router;
