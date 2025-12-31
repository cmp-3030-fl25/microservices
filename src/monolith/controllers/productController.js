// controllers/productController.js
const { Product } = require('../models');

module.exports = {
  async list(req, res) {
    try {
      const rows = await Product.findAll();
      return res.json(rows);
    } catch (err) {
      console.error('List products error:', err);
      res.status(500).json({ error: 'Internal error' });
    }
  },

  async get(req, res) {
    try {
      const p = await Product.findByPk(req.params.id);
      if (!p) return res.status(404).json({ error: 'Not found' });
      res.json(p);
    } catch (err) {
      console.error('Get product error:', err);
      res.status(500).json({ error: 'Internal error' });
    }
  },

  async create(req, res) {
    try {
      const { name, description, price, stock_qty } = req.body;
      const p = await Product.create({ name, description, price, stock_qty });
      res.status(201).json(p);
    } catch (err) {
      console.error('Create product error:', err);
      res.status(500).json({ error: 'Internal error' });
    }
  },

  async update(req, res) {
    try {
      const p = await Product.findByPk(req.params.id);
      if (!p) return res.status(404).json({ error: 'Not found' });

      const { name, description, price, stock_qty } = req.body;
      await p.update({ name, description, price, stock_qty });
      res.json(p);
    } catch (err) {
      console.error('Update product error:', err);
      res.status(500).json({ error: 'Internal error' });
    }
  }
};
