const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, default: "general" },
    stock: { type: Number, default: 0 },
    attributes: { type: Object, default: {} }   // Anything dynamic
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);
