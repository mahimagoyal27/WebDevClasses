const express = require("express");
const authRouter = express.Router();

authRouter.get("/",(req,res)=>{
    res.send("This is Login Route");
})

authRouter.get("/register",(req,res)=>{
    const {userName,password} = req.query;
    if(userName === "kiet" && password === "mca"){
        res.status(200).json({message: "User Registered!"});
    }else{
        res.status(404).json({error: "User Not Registered!"})
    }
})

module.exports = authRouter;