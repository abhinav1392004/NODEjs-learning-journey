const http=require("http");

http.createServer((req, res)=>{
    // console.log(req);
    // console.log(req.url);
    // console.log(req.headers);
    // console.log(req.headers.host);
    // console.log(req.method);

    if(req.url=="/"){
        res.write("<h1>Home Page</h1>");
    }
    else if(req.url=="/login"){
        res.write("<h1>Login Page</h1>");
    }
    
    res.end();
}).listen(5700);
