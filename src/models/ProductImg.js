const { DataTypes } = require('sequelize');
const sequelize = require('../utils/connection');

const ProductImg = sequelize.define('productImg', {
    url: {
        type: DataTypes.STRING,
        allowNull: false
    },
    filename: {                 // public_id de Cloudinary, sirve para borrarla
        type: DataTypes.STRING,
        allowNull: false
    },
    // productId (lo agrega la relación)
}, {
    timestamps: false
});

module.exports = ProductImg;