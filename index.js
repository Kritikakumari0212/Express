// const express=require("require")       //importinhg expressjs using commonjs syntax

import express from "express";         //importinhg expressjs ES6 syntax

export const app=express()  //init of express
app.get("/",(req,res)=>{
    res.send("Server is Running");
    //creating get route "/" that send text response
})
app.get("/login", (req, res) =>{
    res.send("login page")
})
app.get("/about", (req, res) =>{
    res.send("about page")
})
app.post("/submit",(req,res)=>{
    res.send("working")
})

app.listen(4400,()=>{
    console.log("server is running")
});


//custom commands= make in package.json