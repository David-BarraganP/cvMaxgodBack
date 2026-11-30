const { DataTypes } = require('sequelize');
const sequelize = require('../utils/connection');

const Order = sequelize.define('order', {
    status: {
        type: DataTypes.ENUM('pending', 'paid', 'ready_pickup', 'delivered', 'cancelled'),
        allowNull: false,
        defaultValue: 'pending'
    },
    phone: {
        type: DataTypes.STRING,
        allowNull: false
    },
    notes: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    total: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false
    },
    // Quién recoge la joya
    pickupName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    pickupIdNumber: {
        type: DataTypes.STRING,
        allowNull: false
    },
    pickupCode: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    // Pago
    paymentMode: {
        type: DataTypes.ENUM('in_store', 'online'),
        allowNull: false,
        defaultValue: 'in_store'
    },
    paymentMethod: {
        type: DataTypes.ENUM('cash', 'transfer', 'card'),  // lo registra el admin al entregar
        allowNull: true
    },
    paymentRef: {
        type: DataTypes.STRING,    // referencia de la pasarela (pago en línea, más adelante)
        allowNull: true
    },
    // Autorización de tratamiento de datos
    dataPolicyAcceptedAt: {
        type: DataTypes.DATE,
        allowNull: false
    },
    // userId
});

module.exports = Order;