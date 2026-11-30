const express = require('express');
const { getAll, create, update, getByCode } = require('../controllers/order.controller');
const { verifyAdmin } = require('../utils/verifyAdmin');

const routerOrder = express.Router();

routerOrder.route('/')
    .get(getAll)
    .post(create);

routerOrder.route('/code/:code')
    .get(verifyAdmin, getByCode)

routerOrder.route('/:id')
    .put(verifyAdmin, update);

module.exports = routerOrder;