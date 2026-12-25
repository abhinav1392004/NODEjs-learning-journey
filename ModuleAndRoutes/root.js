const http=require("http");
const userForm=require("./form.js");
const userDataSubmit=require("./userDataSubmit");

http.createServer((req,res)=>{
    res.writeHead(200, {"content-type":"text/html"});
    if(req.url=="/" && req.method === "GET"){
        userForm(req, res);
    }else if(req.url=="/submited" && req.method === "POST"){
        userDataSubmit(req, res);
        res.write("User data saved");
    }  

    res.end();
}).listen(4700);