const http = require("http");
const fs = require("fs");
const server = (req,res) =>{
    // res.writeHeader(200,{"Content-Type":"application/json"});
    res.writeHeader(200, {"Content-Type":"text/html"});

    if(req.url==="/"){
        res.write("Welcome to Node Js by using HTTP WebServer");
    }else if(req.url==="/about"){
        res.write("Welcome to about page");
    }else if(req.url==="/rfile"){
        fs.readFile("indexcallback.js","utf8",(error,data)=>{
            if(error){
                console.log(error)
            }else{
                // res.write("File Read Operation successfull");
                // console.log(data);
                res.write(`<prev>${data}</prev>`)
            }
        });
        
    }
    res.end();
}

http.createServer(server)
    .listen(3000,(error)=>{
        if(error){
            console.log(error);
        }
        console.log("Running on port number 3000...");
})