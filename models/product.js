const mongoose = require('mongoose');
const schema = mongoose.Schema;
const productSchema = new schema({
    name: String,
    id: Number,
    img: String,
    price: Number,
    description: String
});

const Product = mongoose.model('Product', productSchema);
module.exports=Product
