// models/product.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Product = sequelize.define('Product', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00
    },
    stock_qty: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    // Embedded reviews as JSONB array of objects
    reviews: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: [] // each element: { id, userId, rating, comment, createdAt }
    },
    createdAt: {
      type: DataTypes.DATE,
      field: 'created_at',
      defaultValue: DataTypes.NOW
    },
    updatedAt: {
      type: DataTypes.DATE,
      field: 'updated_at',
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: 'products',
    timestamps: true,
    underscored: true
  });

  // Helper instance method (optional)
  Product.prototype.addReview = async function (reviewObj, options = {}) {
    const current = Array.isArray(this.reviews) ? this.reviews.slice() : [];
    // ensure unique id (simple approach)
    const newId = (current.length ? (Math.max(...current.map(r => r.id || 0)) + 1) : 1);
    const toInsert = {
      id: newId,
      userId: reviewObj.userId,
      rating: reviewObj.rating,
      comment: reviewObj.comment,
      createdAt: new Date().toISOString()
    };
    current.push(toInsert);
    this.reviews = current;
    await this.save(options); // respect transaction if provided in options
    return toInsert;
  };

  return Product;
};
