// routes/products.js
const express = require('express');
const controller = require('../controllers/productController');

const router = express.Router();

router.get('/', controller.list);
router.get('/:id', controller.get);
router.post('/', controller.create);
router.put('/:id', controller.update);

module.exports = router;
