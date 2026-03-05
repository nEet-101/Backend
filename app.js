//import express package
const express = require('express'); //express is a toolbox using which we can create server
const app = express(); // this open ups the toolbox (stores tools inside app varible)
const morgan = require('morgan');


//rendering html page on brower -> this is done through installing view engine -> "ejs"
app.set('view engine', 'ejs')

//third-party middleware -> morgan (provides the details regarding http methods)
app.use(morgan('dev'));

//custom middleware
// app.use((req,res,next) => {
//     console.log("Hello from middleware");
//     const a = 10;
//     const b = 20;
//     console.log(a+b);
//     return next();
// })

app.get('/home', (req,res) => {
    res.render('index')
})

//routing
//creating a particular middleware for specific request only
app.get('/', (req,res,next) => {
    console.log("Hello from personal middleware!");
    next()
}, 
(req,res) => {
    res.send("Hello there!")
})

app.get('/profile', (req,res) => {
    res.send("Profiling in progress..")
})

app.get('/about', (req,res) => {
    res.send("About in progress")
})

app.listen(3000)
