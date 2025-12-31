// routes/orders.js
const express = require('express');
const controller = require('../controllers/orderController');

const router = express.Router();

router.post('/', controller.create);
router.get('/:id', controller.get);

module.exports = router;
