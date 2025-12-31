// controllers/orderController.js
const { sequelize, Product, Order } = require('../models');

module.exports = {
  async create(req, res) {
    const { productId, quantity } = req.body;

    try {
      const result = await sequelize.transaction(async (t) => {
        // Row lock to avoid concurrent race on stock
        const product = await Product.findByPk(productId, { transaction: t, lock: t.LOCK.UPDATE });
        if (!product) {
          throw new Error('Product not found');
        }
        if (product.stock_qty < quantity) {
          throw new Error('Not enough stock');
        }

        const total = (parseFloat(product.price) * quantity).toFixed(2);

        product.stock_qty = product.stock_qty - quantity;
        await product.save({ transaction: t });

        const order = await Order.create({
          product_id: productId,
          quantity,
          total_price: total
        }, { transaction: t });

        return { order, product };
      });

      res.status(201).json({
        message: "Order created",
        order: result.order,
        updatedProduct: result.product
      });

    } catch (err) {
      console.error('Create order error:', err);
      res.status(400).json({ error: err.message });
    }
  },

  async get(req, res) {
    try {
      const o = await Order.findByPk(req.params.id, {
        include: { model: Product, as: 'product' }
      });
      if (!o) return res.status(404).json({ error: 'Not found' });

      res.json(o);
    } catch (err) {
      console.error('Get order error:', err);
      res.status(500).json({ error: 'Internal error' });
    }
  }
};
