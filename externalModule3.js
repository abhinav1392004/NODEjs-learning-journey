//We have 3 types of module - 1. Core module , 2.External module , 3.Custom module

const colo=require("colors");

console.log(colo.green("This text is in red colour using external module - we have installed colours module..."));

const http=require("http");
http.createServer((req, res)=>{
    res.write(colo.green("Hii Everyone!"));
    res.end("Program Stoped");
}).listen(4200);