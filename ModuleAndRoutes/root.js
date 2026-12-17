const http=require("http");
const userForm=require("./form.js");
const userDataSubmit=require("./userDataSubmit");

http.createServer((req,res)=>{
    res.writeHead(200, {"content-type":"text/html"});
    if(req.url=="/"){
        userForm(req, res);
    }else if(req.url=="/submited"){
        userDataSubmit(req, res);
    }   
    res.end();
}).listen(4700);