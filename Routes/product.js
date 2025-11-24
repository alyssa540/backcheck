const express = require('express');
const productrouter = express.Router();
const product = require('../models/product');
//add product
productrouter.post('/addproduct', async (req, res) => {
    try {
        let newproduct=new product(req.body);
        let result = await newproduct.save();
        res.send({product:result, msg:"product added successfully"});
    } catch (error) {
        console.log(error);
    }
});
// get all products
productrouter.get('/', async (req, res) => {
    try {
        let result = await product.find();
        res.send({product:result, msg:"all products"}); } catch (error) {
        console.log(error);
    }});
    //get one product
    productrouter.get('/:id', async (req, res) => {
    try {
        let result = await product.findById(req.params.id);
        res.send({product:result, msg:"one product"}); } catch (error) {
        console.log(error);
    }});









        // delete product
productrouter.delete('/delete/:id', async (req, res) => {
    try {
        let result = await product.findByIdAndDelete(req.params.id);
        res.send({ msg:"product deleted successfully"}); } 
        catch (error) {
        console.log(error); 
    }});
        //update product
productrouter.put('/update/:id', async (req, res) => {
    try {
        let result = await product.findByIdAndUpdate({_id:req.params.id}, {$set:{...req.body}});
        res.send({ msg:"product updated successfully"});} 
        catch (error) {
        console.log(error); 
    }});




module.exports = productrouter;