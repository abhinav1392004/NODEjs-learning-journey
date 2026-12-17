// const arg = process.argv;
// console.log(arg);


const http=require("http");
const arg=process.argv;
http.createServer((req, res)=>{
    res.write("this is the dynamic port");
    res.end();
}).listen(arg[2])