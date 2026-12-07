const catchError = require('../utils/catchError');
const {User} = require('../models');
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

// Solo admin: lista todos los usuarios
const getAll = catchError(async(req, res) => {
    const result = await User.findAll()
    return res.json(result)
});

// Registro público: SIEMPRE crea un customer
const create = catchError(async(req, res) => {
    const { userName, email, password } = req.body
    if(!password || password.length < 8){
        return res.status(400).json({ password: 'La contraseña debe tener mínimo 8 caracteres' })
    }
    const result = await User.create({ userName, email, password, rol: 'customer'})
    return res.status(201).json(result)
});

// Solo admin: elimina un usuario
const remove = catchError(async(req, res) => {
    const {id} = req.params
    const result = await User.destroy({where: {id}})
    if(!result) return res.sendStatus(404)
    return res.sendStatus(204)
});

// Cada usuario edita solo el suyo (o un admin). Solo se permite cambiar userName
const update = catchError(async(req, res) => {
    const {id} = req.params

    delete req.body.email
    delete req.body.password

    const result = await User.findByPk(id)
    if(!result) return res.sendStatus(403)
    const userUpdate = await result.update(
     { userName: req.body.userName },
     { where: { id }, returning: true }
    )
    return res.json(userUpdate)

});

// login de los usuarios con credenciales 
const login = catchError(async(req, res) => {
    const {email, password } = req.body
        if (!email || !password){
        return res.status(400).json({ error: 'Email y contraseña son obligatorios' })
        } 

        const user = await User.findOne({where: {email}})
        if(!user) return res.status(401).json({error: 'credenciales invalidas'})
        
        const isValid = await bcrypt.compare(password, user.password)
        if(!isValid) return res.status(401).json({error: 'credenciales invalidas'})

        const token = jwt.sign(
            {user},
            process.env.TOKEN_SECRET,
            {expiresIn: "1d"}
        );

        return res.json({user, token})
});

module.exports = {
    getAll,
    create,
    remove,
    update,
    login
}