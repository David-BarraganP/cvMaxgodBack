const catchError = require('../utils/catchError');
const {Category} = require('../models');
const { where } = require('sequelize');

// Público: obtiene una categoría por id
const getAll = catchError(async(req, res) => {
    const result = await Category.findAll({order: [['name', 'ASC']]})
    return res.json(result)
});

// Admin: crea una categoría
const create = catchError(async(req, res) => {
   const result = await Category.create({name: req.body.name?.trim()})
   return res.status(201).json(result)
});

// Público: obtiene una categoría por id
const getOne = catchError(async(req, res) => {
    const {id} = req.params
    const result = await Category.findByPk(id)
    if(!result) return res.sendStatus(404)
        return res.json(result)
});

// Admin: elimina una categoría
const remove = catchError(async(req, res) => {
    const {id} = req.params
    const result = await Category.destroy({where: {id}})
    if(!result) return res.sendStatus(404)
    return res.sendStatus(204)
});

const upDate = catchError(async(req, res) => {
    const {id} = req.params

    const result = await Category.findByPk(id)
    if(!result) return res.sendStatus(404)

    const categoryUpdte = await result.update(
        {name: req.body.name?.trim()},
        {where: { id }, returning: true}
    )
    return res.json(categoryUpdte)
});




module.exports = {
    getAll,
    create,
    getOne,
    remove,
    upDate
}