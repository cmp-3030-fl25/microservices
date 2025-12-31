// controllers/reviewController.js
const { sequelize, Product } = require('../models');

module.exports = {
  async list(req, res) {
    try {
      const product = await Product.findByPk(req.params.productId);
      if (!product) return res.status(404).json({ error: 'Product not found' });

      res.json(product.reviews || []);
    } catch (err) {
      console.error('List reviews error:', err);
      res.status(500).json({ error: 'Internal error' });
    }
  },

  async create(req, res) {
    const { productId } = req.params;
    const { userId, rating, comment } = req.body;

    try {
      const review = await sequelize.transaction(async (t) => {
        const product = await Product.findByPk(productId, { transaction: t, lock: t.LOCK.UPDATE });
        if (!product) throw new Error("Product not found");

        const newReview = await product.addReview(
          { userId, rating, comment },
          { transaction: t }
        );

        return newReview;
      });

      res.status(201).json(review);

    } catch (err) {
      console.error('Create review error:', err);
      res.status(400).json({ error: err.message });
    }
  }
};
