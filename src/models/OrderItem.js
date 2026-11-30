const { DataTypes } = require('sequelize');
const sequelize = require('../utils/connection');

// Una pieza dentro de una orden, con los datos "congelados" al momento de la compra
const OrderItem = sequelize.define('orderItem', {
    internalCode: {
    type: DataTypes.STRING,
    allowNull: false
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    price: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false
    },
    // orderId
    // productId
}, {
    timestamps: false
});

module.exports = OrderItem;
OrderItem
