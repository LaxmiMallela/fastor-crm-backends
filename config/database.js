const { Sequelize } = require('sequelize');
const path = require('path');
require('dotenv').config();

const DIALECT = process.env.DB_DIALECT || 'sqlite';
const STORAGE = process.env.DB_STORAGE || path.join(__dirname, '..', 'crm_db.sqlite');

const sequelize = new Sequelize({
  dialect: DIALECT,
  storage: DIALECT === 'sqlite' ? STORAGE : undefined,
  logging: false, // disable SQL logs in console
});

module.exports = sequelize;
