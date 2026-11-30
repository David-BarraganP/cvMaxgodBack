const { DataTypes } = require('sequelize');
const sequelize = require('../utils/connection');
const bcrypt = require('bcrypt')

// Definición del modelo User con Sequelize
const User = sequelize.define('user', {
    userName: {
        type: DataTypes.STRING,
        allowNull: false
    },
     email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true, // El email debe ser único
        validate: {isEmail: true}
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false // La contraseña no puede ser nula
    },
    rol: {
        type: DataTypes.ENUM('admin', 'customer'),
        allowNull: false,
        defaultValue: 'customer' // rol por defecto
    }
});

// Nunca devolver la contraseña en las respuestas
// Método que elimina la contraseña al devolver datos del usuario
User.prototype.toJSON = function () {
    const values = { ...this.get() }
    delete values.password
    return values
};

// Hook que encripta la contraseña antes de crear el usuario
// Normaliza el email y encripta la contraseña al crear
User.beforeCreate(async(user) =>{
    user.email = user.email.trim().toLowerCase()
    user.password = await bcrypt.hash(user.password, 10)
});

module.exports = User;