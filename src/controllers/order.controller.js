const catchError = require('../utils/catchError')
const sequelize = require('../utils/connection')
const generatePickupCode = require('../utils/generatePickupCode')
const {Order, Product, Cart, OrderItem, User} = require('../models')


const PAYMENT_METHODS = ['cash', 'transfer', 'card']
const ONLINE_PAYMENTS_ENABLED = false   // pasar a true cuando conectemos la pasarela
const ID_REGEX = /^[0-9A-Za-z]{5,15}$/

// Cambios de estado permitidos ('paid' lo pondrá la pasarela, no el admin)
const TRANSITIONS = {
    pending: ['ready_pickup', 'cancelled'],   // 'paid' lo pondrá la pasarela, no el admin
    paid: ['ready_pickup', 'cancelled'],
    ready_pickup: ['delivered', 'cancelled'],
    delivered: [],
    cancelled: []
};

// Error con código HTTP, para cortar la transacción con un mensaje claro
const httpError = (status, message, extra = {}) =>
    Object.assign(new Error(message), { status, extra })

// Cliente: sus órdenes. Admin: todas
const getAll = catchError(async(req, res) => {
    const userId = req.user.id
    const rol = req.user.rol

    const result = await Order.findAll({
        where: rol === 'admin' ? {} : { userId },
        include: [
            OrderItem,
            {
                model: User,
                attributes: ['userName', 'email']
            },  
        ],
        order: [['createdAt', 'DESC']]
    })
    return res.json(result)
});

// Crea la orden desde el carrito y reserva las piezas
const create = catchError(async(req, res) => {
    const userId = req.user.id
    const { paymentMode = 'in_store', acceptedDataPolicy } = req.body
    const phone = req.body.phone?.trim()
    const pickupName = req.body.pickupName?.trim()
    const pickupIdNumber = req.body.pickupIdNumber?.toString().replace(/[.\s-]/g, '')
    const notes = req.body.notes?.trim() || null

    const errors = {}
    if (!phone) errors.phone = 'El teléfono es obligatorio'
    if (!pickupName) errors.pickupName = 'El nombre de quien recoge es obligatorio'
    if (!pickupIdNumber || !ID_REGEX.test(pickupIdNumber)) {
        errors.pickupIdNumber = 'El documento no es válido'
    }
    if (acceptedDataPolicy !== true) {
        errors.acceptedDataPolicy = 'Debes aceptar el tratamiento de datos personales'
    }
    if (!['in_store', 'online'].includes(paymentMode)) {
        errors.paymentMode = 'Modo de pago inválido'
    }
    if (Object.keys(errors).length) return res.status(400).json(errors)

    if (paymentMode === 'online' && !ONLINE_PAYMENTS_ENABLED) {
        return res.status(400).json({ paymentMode: 'El pago en línea aún no está disponible' })
    }

// orden 
// const cart = 1
    const order = await sequelize.transaction(async (t) => {
        const cart = await Cart.findAll({
            where: {userId},
            include: [Product],
            transaction: t
        })
    if (!cart.length) throw httpError(404, 'Tu carrito está vacío')

    const unavailable  = cart.filter((item) => !item.product.isAvailable)
    if(unavailable.length){
        throw httpError(409, 'Algunas piezas ya no están disponibles',{
          unavailable: unavailable.map((item) =>  item.product.title)
        })
    }

     // Reserva atómica de las piezas
    const ids = cart.map((item) => item.productId)
    const [count] = await Product.update(
        {isAvailable: false},
        {where: {id: ids, isAvailable: true}, transaction: t}
    )
    if(count !== ids.length){
        throw httpError (409, 'Algunas piezas ya no están disponibles')
    }

    const total = cart.reduce((sum, item) => sum + Number(item.product.price), 0)
    const newOrder = await Order.create({
        userId,
        phone,
        notes,
        total,
        status: 'pending',
        pickupName,
        pickupIdNumber,
        pickupCode: generatePickupCode(),
        paymentMode,
        dataPolicyAcceptedAt: new Date()
    }, {transaction: t })

    await OrderItem.bulkCreate(
        cart.map((item) => ({
            orderId: newOrder.id,
            productId: item.productId,
            internalCode: item.product.internalCode,
            title: item.product.title,
            price: item.product.price
        })),
        {transaction: t}
    )

    await Cart.destroy({where: {userId}, transaction: t})
    return newOrder
    });

    const result = await Order.findByPk(
        order.id,
        {include: [OrderItem]}
    )
    return res.status(201).json(result)
});

// Admin: busca un pedido por su código de retiro
const getByCode = catchError(async (req, res) => {
    const pickupCode = req.params.code.trim().toUpperCase()
    const result = await Order.findOne({
        where: {pickupCode},
        include: [
            OrderItem,
            {
                model: User,
                attributes: ['userName', 'email']
            }
        ]
    })
    if(!result) return res.sendStatus(404)
    return res.json(result)
});

// Admin: cambia el estado. Si se cancela, las piezas vuelven a estar disponibles
const update = catchError(async(req, res) => {
    const {id} = req.params
    const {status, paymentMethod} = req.body   // <- cambio 1: paymentMethod

    const result = await Order.findByPk(id, {include: [OrderItem]})
    if(!result) return res.sendStatus(404)

    if(!TRANSITIONS[result.status].includes(status)){
        return res.status(400).json({
            error: `No se puede pasar de "${result.status}" a "${status}"`
        })
    }

    const mustRegisterPayment = status === 'delivered' && result.paymentMode === 'in_store'
    if(mustRegisterPayment && !PAYMENT_METHODS.includes(paymentMethod)){   // <- cambio 2: paymentMethod
        return res.status(400).json({
            paymentMethod: 'Indica el método de pago: cash, transfer o card'
        })
    }

    // console.log(Object.keys(result.toJSON()))

    await sequelize.transaction(async (t) => {
        await result.update(
            {status, ...(mustRegisterPayment && {paymentMethod})},
            {transaction: t}
        )

        if(status === 'cancelled'){
            const ids = result.orderItems.map((item) => item.productId).filter(Boolean)
            await Product.update(
                {isAvailable: true},
                {where: {id: ids}, transaction: t}
            )
        }
    })

    return res.json(result)
});

module.exports = {
    getAll,
    create,
    getByCode,
    update 
}