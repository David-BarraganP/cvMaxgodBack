const catchError = require('../utils/catchError');
const {Product, Category, ProductImg} = require('../models');


const getAll = catchError(async(req, res) => {
    // Permite filtrar productos por categoría usando query params
    const {category, internalCode} = req.query
    const where = {}
    if (category) where.categoryId = category
    if (internalCode) where.internalCode = internalCode

    // Obtiene todos los productos, incluyendo su categoría
    const result = await Product.findAll({
        where,
        include: [Category, ProductImg],
        order: [['createdAt', 'DESC']]
    })
    return res.json(result)
});

// Admin: crea un producto
const create = catchError(async(req, res) => {
    const result = await Product.create(req.body)
    return res.status(201).json(result)
})

// Público: obtiene un producto por id
const getOne = catchError(async(req, res) =>{
    const {id} = req.params
    const result = await Product.findByPk(id, {include: [Category, ProductImg]})
    if(!result) return res.sendStatus(404)
    return res.json(result)
})


// Admin: elimina un producto
const remove = catchError(async(req, res) =>{
    const {id} = req.params
    const result =  await Product.destroy({where: {id}})
    if(!result) return res.sendStatus(404)
    return res.sendStatus(204)
})

// Admin: actualiza solo los campos enviados
const update = catchError(async(req, res) => {
    const {id} = req.params
    const result = await Product.findByPk(id)
    if(!result) return res.sendStatus(404)
    
    const productUpdate = await result.update(
        req.body,
        { where: { id }, returning: true }
    )
    return res.json(productUpdate)
})

const setImages = catchError(async(req, res) => {
    const {id} = req.params
    const result = await Product.findByPk(id)
    if(!result) return res.sendStatus(404)
    
    await result.setProductImgs(req.body)
    const images = await result.getProductImgs()

    return res.json(images)
});




module.exports = {
    getAll,
    create,
    getOne,
    remove,
    update,
    setImages
}