const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
    image : String,
    name : String,
    description: String,
    price: Number
})

const ProductModal = mongoose.model("products",productSchema);

module.exports = ProductModal;