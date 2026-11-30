const catchError = require('../utils/catchError');
const {Cart, Product, Category, ProductImg} = require('../models');

// Carrito del usuario autenticado, con la info de cada pieza
// incluyendo info del producto y su categoría
const getAll = catchError(async(req, res) => {
    const result = await Cart.findAll({
        where: {userId: req.user.id},
        include: [{
            model: Product,
            attributes: {exclude: ["createdAt", "updatedAt"]},
            include:[
                {
                    model: Category,
                    attributes:['name']
                },{
                    model:ProductImg
                }
            ]         
        }]
    })
    return res.json(result)
});

// Agrega una pieza al carrito (solo si existe y está disponible)
const create = catchError(async(req, res) => {
    const userId = req.user.id
    const {productId} = req.body
    if(!productId) return res.sendStatus(400).json({ error: 'productId es obligatorio' })
    
    const result = await Product.findByPk(productId)
    if(!result) return res.sendStatus(404)
    if(!result.isAvailable){
        return res.status(409).json({ error: 'Esta pieza ya no está disponible' })
    }
    
    const [item, created] = await Cart.findOrCreate({where: {userId, productId}})
    return res.status(created ? 201 : 200).json(item)
});

const remove = catchError(async(req,res) => {
    const {id} = req.params
    const userId = req.user.id
    const result = await Cart.destroy({where: {id, userId}})
    if (!result) return res.sendStatus(404)
    return res.sendStatus(204)
});

module.exports = {
    getAll,
    create,
    remove
}