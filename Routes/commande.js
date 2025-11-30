const express = require('express');
const commanderouter = express.Router();
const Commande = require('../models/commande');
//addcommande
commanderouter.post('/addcommande', async (req, res) => {
    try {
        let newcommande=new Commande(req.body);
        let result = await newcommande.save();
        res.send({commande:result, msg:"commande added successfully"});
    } catch (error) {
        console.log(error);
    }
});
// get all commandes
commanderouter.get('/', async (req, res) => {
    try {
        let result = await Commande.find();
        res.send({commande:result, msg:"all commandes"}); } catch (error) {
        console.log(error);
    }});
    //get one commande
    commanderouter.get('/:id', async (req, res) => {
    try {
        let result = await Commande.findById(req.params.id);
        res.send({commande:result, msg:"one commande"}); } catch (error) {
        console.log(error);
    }});

  // delete commande
commanderouter.delete('/delete/:id', async (req, res) => {
    try {
        let result = await Commande.findByIdAndDelete(req.params.id);
        res.send({ msg:"commande deleted successfully"}); } 
        catch (error) {
        console.log(error); 
    }});
        //update commande
commanderouter.put('/update/:id', async (req, res) => {
    try {
        let result = await Commande.findByIdAndUpdate({_id:req.params.id}, {$set:{...req.body}});
        res.send({ msg:"commande updated successfully"});} 
        catch (error) {
        console.log(error); 
    }});




module.exports = commanderouter;

