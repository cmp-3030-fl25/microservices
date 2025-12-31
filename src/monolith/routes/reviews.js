// routes/reviews.js
const express = require('express');
const controller = require('../controllers/reviewController');

const router = express.Router();

// GET /reviews/product/5
router.get('/product/:productId', controller.list);

// POST /reviews/product/5
router.post('/product/:productId', controller.create);

module.exports = router;
