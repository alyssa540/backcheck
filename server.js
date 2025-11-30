const express = require('express');
const app = express();

require('dotenv').config();
const connectDB = require('./connect_db');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
app.use(cors());
connectDB();
app.use(express.json());
app.use('/user', require('./Routes/user'));
app.use('/product', require('./Routes/product'));
app.use('/commande', require('./Routes/commande'));
app.listen(process.env.PORT,(err)=>err?console.log(err):console.log("Server is running on port 5000"));