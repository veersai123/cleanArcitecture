// src/routes/badRoutes.js

const express = require('express');
const router = express.Router();
const badController = require('../bad_example/BadBuyProductController');

// Setup bad route
router.post('/bad-buy', badController.buyProduct);

module.exports = router;
