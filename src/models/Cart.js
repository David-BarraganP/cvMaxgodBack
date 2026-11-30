const { DataTypes } = require('sequelize');
const sequelize = require('../utils/connection');

// Un item del carrito = una pieza única que un usuario quiere comprar
const Cart = sequelize.define('cart', {
    // userId
    // productId
},{
    indexes: [
        // la misma pieza no se repite en el carrito
        { unique: true, fields: ['userId', 'productId'] }  
    ]
});

module.exports = Cart;