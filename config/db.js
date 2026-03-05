// This file is configuration of MongoDB.

//import mongoose
const mongoose = require('mongoose')

//connect with DB
const connection = mongoose.connect('mongodb://0.0.0.0/men').then(() => {
    console.log("DataBase connected successfully");
})

//export connection (so that app.js can import it)
module.exports = connection
