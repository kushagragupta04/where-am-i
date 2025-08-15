const express = require('express');
const app = express();

const https = require("http");


const socketio = require("socket.io");
const server = https.createServer(app);
const path = require("path"); 

app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));

const io = socketio(server);

io.on("connection", function(socket){
    socket.on("send-location",function(data){
        io.emit("receive-location",{id: socket.id, ...data})
    });

    socket.on("disconnect", function(){
        io.emit("user-disconnected", socket.id);
    })
    console.log("socket connected");
});


app.get('/', (req, res) => {
    res.render("index");
});


server.listen(3001,()=>{
    console.log("running...");
});