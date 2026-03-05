/*
Mongoose Library
       │
       ▼
Create Schema (structure of data)
       │
       ▼
Create Model (tool to interact with DB)
       │
       ▼
Export Model (use in other files)
 */


//import mongoose package
const mongoose = require("mongoose")

//create userSchema
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
})

//create module
const userModel = mongoose.model('user',userSchema)

//export userModel and userSchema
module.exports = userModel


