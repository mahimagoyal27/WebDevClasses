const { error } = require("console");
const express = require("express")
const app = express();
const path = require("path");
const public = path.join(__dirname,"/public");
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(public));

app.get("/",(req,res)=>{
    res.send("Welcome to Express JS");
})

app.get("/about",(req,res)=>{
    res.send("This is about page");
})
app.get("/user",(req,res) =>{
    const user = req.query.user;
    const pwd = req.query.pwd;
    if(user === "kiet" && pwd === "mca"){
        res.status(200).json({message : "All Set Done Ok" });
    }else{
        res.status(404).json({error : "User Not found Error Occured"});
    }
})
app.get("/login/:user/:pwd",(req,res)=>{
    const{user,pwd} = req.params;
    if(user === "kiet" && pwd === "mca"){
        res.status(200).json({message : "All Set Done Ok" });
    }else{
        res.status(404).json({error : "User Not found Error Occured"});
    }
})


app.get("/sendJson",(req,res)=>{
    res.send("{message: This is json format data}");
})

app.get("/htmlFile",(req,res) =>{
    res.sendFile(`${public}/mypage.html`);
})

app.listen(3000,(error)=>{
    if(error){
        console.log(error);
    }
    console.log("Express Server Running on http://localhost:3000");
})

app.get("/auth",(req,res)=>{
    const{user,pwd} = req.body;
    if(user === "kiet" && pwd === "mca"){
        res.status(200).json({
            id: new Date(Date.now()),
            message : "All Set Done Ok" });
    }else{
        res.status(404).json({error : "User Not found Error Occured"});
    }
})


// *************************POST Method***************************
app.post("/login1",(req,res)=>{
    const data = req.json;
    const {user,pwd} = data;
    if(user === "kiet" && pwd === "mca"){
        res.status(200).json({message : "All Set Done Ok" });
    }else{
        res.status(404).json({error : "User Not found Error Occured"});
    }
})