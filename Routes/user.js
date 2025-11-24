const express = require('express');
const userrouter = express.Router();
const User = require('../models/user');
//add user
userrouter.post('/adduser', async (req, res) => {
    try {
        let newuser=new User(req.body);
        let result = await newuser.save();
        res.send({user:result, msg:"user added successfully"});
    } catch (error) {
        console.log(error);
    }
});
// get all users
userrouter.get('/', async (req, res) => {
    try {
        let result = await User.find();
        res.send({user:result, msg:"all users"}); } catch (error) {
        console.log(error);
    }});
    //get one user
    userrouter.get('/:id', async (req, res) => {
    try {
        let result = await User.findById(req.params.id);
        res.send({user:result, msg:"one user"}); } catch (error) {
        console.log(error);
    }});









        // delete user
userrouter.delete('/delete/:id', async (req, res) => {
    try {
        let result = await User.findByIdAndDelete(req.params.id);
        res.send({ msg:"user deleted successfully"}); } 
        catch (error) {
        console.log(error); 
    }});
        //update user
userrouter.put('/update/:id', async (req, res) => {
    try {
        let result = await User.findByIdAndUpdate({_id:req.params.id}, {$set:{...req.body}});
        res.send({ msg:"user updated successfully"});} 
        catch (error) {
        console.log(error); 
    }});




module.exports = userrouter;