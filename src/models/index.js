const User = require("./User");
const Category = require("./Category");
const Product = require("./Product");
const ProductImg = require("./ProductImg");
const Cart = require("./Cart");
const Order = require('./Order');
const OrderItem = require('./OrderItem');


// a product le agregamos categoryId
// product -> categoryId
Product.belongsTo(Category)
Category.hasMany(Product)

// ProductImg -> productId
ProductImg.belongsTo(Product);
Product.hasMany(ProductImg);

// cart -> userId
Cart.belongsTo(User)
User.hasMany(Cart)

// cart -> productId
Cart.belongsTo(Product)
Product.hasMany(Cart)

// Order -> userId
Order.belongsTo(User);
User.hasMany(Order);

// OrderItem -> orderId
OrderItem.belongsTo(Order);
Order.hasMany(OrderItem);

// OrderItem -> productId
OrderItem.belongsTo(Product);
Product.hasMany(OrderItem);



module.exports = {
    User,
    Category,
    Product,
    ProductImg,
    Cart,
    Order,
    OrderItem

}