const express = require('express')
const app = express()
require('dotenv').config()
const http = require('http')

const server = http.createServer(app)
const socket = require('socket.io')

const path = require('path')

const io = new socket.Server(server)

io.on('connection',(client)=>{
    console.log("client connected")
})

app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,"index.html"))
})

server.listen(process.env.PORT,()=>{
    console.log("server is running in http://localhost:3000")
})