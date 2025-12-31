// db/index.js
const { Sequelize } = require('sequelize');

// Configure via environment variables or hardcode for local lab:
const DB_NAME = process.env.DB_NAME || 'products_db';
const DB_USER = process.env.DB_USER || 'khaled';
const DB_PASS = process.env.DB_PASS || 'password';
const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_PORT = process.env.DB_PORT || 5432;

// Use pool options suitable for a lab
const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  host: DB_HOST,
  port: DB_PORT,
  dialect: 'postgres',
  logging: console.log, // set to false to silence
  pool: {
    max: 10,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
});

module.exports = sequelize;
