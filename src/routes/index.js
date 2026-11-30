const express = require('express');
const routerUser = require('./user.router');
const routerCategory = require('./category.router');
const routerProduct = require('./product.router');
const routerProductImg = require('./productImg.router');
const routerCart = require('./cart.router');
const routerOrder = require('./order.router');
const { verifyJwt } = require('../utils/verifyJWT');
const { verifyAdmin } = require('../utils/verifyAdmin');
const router = express.Router();

// colocar las rutas aquí 
//router.use('/name',routerName) example
router.use('/users', routerUser)
router.use('/categories', routerCategory)
router.use('/products', routerProduct)
router.use('/product_images',verifyJwt, verifyAdmin, routerProductImg)
router.use('/cart', verifyJwt, routerCart)
router.use('/orders', verifyJwt, routerOrder);


module.exports = router;