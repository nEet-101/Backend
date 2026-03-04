//imporrt of package http
const http = require('http')

//server creation
const server = http.createServer((req, res) => {
    //routing
    if(req.url=="/profile"){
        res.end("The profile page")
    }

    if(req.url=="/"){
        res.end("Welcome to homepage")
    }

    if (req.url=="/accounts"){
        res.end("Welcome to accounts!")
    }

    if (req.url == "/login"){
        res.end("Login page!")
    }

})

//run server -> any port should listen for runnig the server
server.listen(3000)

