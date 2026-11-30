const { DataTypes } = require('sequelize');
const sequelize = require('../utils/connection');

const Category = sequelize.define('category', {
    name: {
        type: DataTypes.STRING,
        allowNull: false, // El nombre no puede estar vacío
        unique: true   //Evita categorías repetidas
    },
});

module.exports = Category;