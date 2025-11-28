const express = require("express");
const app = express();
const auth = require("./auth/login")
//The below line is like RequestMapping
app.use("/user",auth)
 
app.get("/",(req,res) =>{
    res.send("Welcome to Advance Rounting in Node JS");
})

app.listen(3000,(error) =>{
    if(error){
        console.log(error);
    }
    console.log("Running on http://localhost:3000");
})