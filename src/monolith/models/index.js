// models/index.js
const sequelize = require('../db');
const ProductFactory = require('./product');
const OrderFactory = require('./order');

const Product = ProductFactory(sequelize);
const Order = OrderFactory(sequelize);

// set up basic FK relation (optional, since reviews are embedded)
Order.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });
Product.hasMany(Order, { foreignKey: 'product_id', as: 'orders' });

module.exports = {
  sequelize,
  Product,
  Order
};
