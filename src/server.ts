/* eslint-disable no-console */

import { Server } from "http";
import express from "express";
import mongoose from "mongoose";
let server : Server;

const app=express()

const startServer=async()=>{
    try{
        await mongoose.connect("mongodb+srv://masuddu216:nUmqrpcLSssODLyO@cluster0.ypvay.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
        console.log("Server is Connected to MongoDB...");
        server=app.listen(3000,()=>{
            console.log("The Server is running on the port on ::: 3000")
        })
    }catch(error){
        console.log(error)
    }
}
startServer();
// There are three kinds of error in Server
// unhandledRejection---> This is related to Promise Return, 
// uncaughtException----> This is related to Local Server Problem, 
// SIGTERM(Signal Termination Error)--> it is signal termination error 
//      from AWS, VERCEL etc not local problem. we can not get message from SIGTERM(Signal Termination Error)
//but by applying SIGINT--> We can get message from Signal Termination from AWS and VERCEL. 

process.on("unhandledRejection",(err)=>{
console.log("unhandledRejection error detected. Server shutting down...", err);
if(server){
    server.close(()=>{
        process.exit(1)
    })
}
process.exit(1)
})

// Promise.reject(new Error("I forgot to catch this promise"))

process.on("uncaughtException",(err)=>{
    console.log("uncaught exception error detected . server is shutting down", err)
    if(server){
        server.close(()=>{
            process.exit(1)
        })
    }
    process.exit(1)
})
// throw new Error(" I forgot to handled the error")

process.on("SIGTERM", ()=>{
    console.log("SIGTERM signal ERROR detected... Server shutting down")
    if(server){
        server.close(()=>{
            process.exit(1)
        })
    }
    process.exit(1)
})

process.on("SIGINT",()=>{
    console.log("Signal Termination(SIGTERM) from External Server Received. Server shutting Down...")
    if(server){
        server.close(()=>{
            process.exit(1)
        })
    }
    process.exit(1)
})