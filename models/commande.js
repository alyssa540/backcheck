const mongoose = require('mongoose');
const schema = mongoose.Schema;
const commandeSchema = new schema({
    productId: String,
    quantity: Number,
    userId: String,
    orderDate: Date,
    status: String
});

const Commande = mongoose.model('Commande', commandeSchema);
module.exports=Commande
