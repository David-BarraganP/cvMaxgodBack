const { getAll, create, getOne, remove, upDate } = require('../controllers/category.controller');
const express = require('express');
const { verifyJwt } = require('../utils/verifyJWT');
const { verifyAdmin } = require('../utils/verifyAdmin');

const routerCategory = express.Router();

routerCategory.route('/')
    .get(getAll)
    .post(verifyJwt, verifyAdmin,create)

routerCategory.route('/:id')
    .get(getOne)
    .delete(verifyJwt, verifyAdmin, remove)
    .put(verifyJwt, verifyAdmin, upDate)

module.exports = routerCategory;