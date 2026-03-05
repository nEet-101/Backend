//import express package
const express = require('express'); //express is a toolbox using which we can create server
const userModel = require('./models/user')
const dbConnection = require('./config/db');

const app = express(); // this open ups the toolbox (stores tools inside app varible

//rendering html page on brower -> this is done through installing view engine -> "ejs"
app.set('view engine', 'ejs')

//for using css and js 
app.use(express.static("public"))

//inbuilt middlewares are use to print the received data on terminal
app.use(express.json())
app.use(express.urlencoded({extended:true}))


app.get('/form', (req, res) => {
    res.render('index');
})

app.post('/get-form-data', (req,res) => {
    console.log(req.body);
    res.send("data received");
})

app.listen(3000, () => {
    console.log("Sever running succesfully");
})
