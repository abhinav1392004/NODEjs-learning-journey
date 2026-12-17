const http=require("http");
http.createServer((req, res)=>{
    res.write("<h1>Mahima Pagluu</h1>");
    res.end("END Response");
}).listen(4200);