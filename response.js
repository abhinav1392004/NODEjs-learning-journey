const http=require("http");

http.createServer((req, res)=>{
    res.write("<h1>Text in h1</h1>")
    res.write("<h2>Text in h2</h2>")
    res.write("This is the respose");
    res.end("Program ended");
}).listen(4300);