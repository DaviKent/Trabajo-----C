const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Comida = sequelize.define('Comida', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(100), allowNull: false },
  descripcion: { type: DataTypes.TEXT },
  precio: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  categoria: { type: DataTypes.STRING(50) },
  imagen: { type: DataTypes.STRING(255) },
  disponible: { type: DataTypes.BOOLEAN, defaultValue: true },
  id_usuario: { type: DataTypes.INTEGER, allowNull: false },
}, { tableName: 'comidas', timestamps: false });

module.exports = Comida;