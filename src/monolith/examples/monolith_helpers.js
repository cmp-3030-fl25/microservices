// examples/monolith_helpers.js
const { sequelize, Product, Order } = require('../models');

async function syncDb({ force = false } = {}) {
  await sequelize.authenticate();
  // In a lab: sync models to create tables. In production use migrations
  await sequelize.sync({ force });
  console.log('DB synced');
}

// Create a product
async function createProduct({ name, description, price, stock_qty }) {
  const p = await Product.create({ name, description, price, stock_qty });
  return p.toJSON();
}

// Create an order: transactional, checks stock and deducts
async function createOrder({ productId, quantity }) {
  return await sequelize.transaction(async (t) => {
    const product = await Product.findByPk(productId, { transaction: t, lock: t.LOCK.UPDATE });
    if (!product) {
      throw new Error('Product not found');
    }
    if (product.stock_qty < quantity) {
      throw new Error('Not enough stock');
    }
    const total = (parseFloat(product.price) * quantity).toFixed(2);

    // Deduct stock
    product.stock_qty = product.stock_qty - quantity;
    await product.save({ transaction: t });

    // Insert order
    const order = await Order.create({
      product_id: productId,
      quantity,
      total_price: total
    }, { transaction: t });

    return {
      order: order.toJSON(),
      product: product.toJSON()
    };
  });
}

// Add review to embedded JSONB reviews array
async function addReview({ productId, userId, rating, comment }) {
  return await sequelize.transaction(async (t) => {
    const product = await Product.findByPk(productId, { transaction: t, lock: t.LOCK.UPDATE });
    if (!product) throw new Error('Product not found');

    const review = await product.addReview({ userId, rating, comment }, { transaction: t });
    return review;
  });
}

// Simple read endpoints
async function listProducts() {
  const rows = await Product.findAll();
  return rows.map(r => r.toJSON());
}

module.exports = {
  syncDb,
  createProduct,
  createOrder,
  addReview,
  listProducts
};
