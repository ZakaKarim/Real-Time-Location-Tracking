const express = require('express');
const path = require('path');
const app = express();
const http = require('http');

const socketio = require('socket.io');
// const { log } = require('console');

const server = http.createServer(app)

const io = socketio(server)


app.set("view engine", "ejs")
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname,"public")));
// app.set(express.static(path.join(__dirname, "public")))


//Handling io connection in backend
io.on("connection",function (socket){
    socket.on("send-location", function (data){
        io.emit("receive-location", { id: socket.id, ...data})
    })

    socket.on("disconnected", function(){
        io.emit("user-disconnected", socket.id)
    })

    console.log("Connected to socket.io the socket id is", socket.id);
    
})

app.get('/', function (req,res){
    // res.json("hello")
    //res.send("hello")
    res.render('index')
})

// server.listen(3000)
server.listen(3000,()=>{
    console.log("server is running on port 3000")
})