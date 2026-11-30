const { DataTypes } = require('sequelize');
const sequelize = require('../utils/connection');

const Product = sequelize.define('product', {
    internalCode: {
    type: DataTypes.STRING,    // código de la joya en el local
    allowNull: false,
    unique: true
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    price: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false,
        validate: { min: 0 }
    },
    material: {
        type: DataTypes.STRING,    // oro, plata, etc.
        allowNull: false
    },
    karat: {
        type: DataTypes.INTEGER,   // 10k, 14k, 18k, 22k, 24k (opcional)
        allowNull: true
    },
    weight: {
        type: DataTypes.DECIMAL(10, 2),  // gramos (opcional)
        allowNull: true,
        validate: { min: 0 }
    },
    size: {
        type: DataTypes.STRING,    // talla de anillo "7", largo de cadena "50 cm" (opcional)
        allowNull: true
    },
    condition: {
        type: DataTypes.ENUM('new', 'used'),
        allowNull: false,
        defaultValue: 'new'
    },
    isAvailable: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
},
    // categoryId 
});

module.exports = Product;