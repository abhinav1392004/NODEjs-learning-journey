const http=require("http");

// http.createServer((req, res)=>{
//     res.writeHead(200, {"Content-type":"text/html"});

//     if(req.url=="/"){
//         res.write(`
//         <form action="submited" method="post">
//             <input type="text" placeholder="Enter name" name="Name"/>
//             <input type="text" placehoder="Enter Email" name="Email"/>
//             <button>Submit</button>
//         </form>
//         `)
//     res.end();
//     }else if(req.url=="/submited"){
//         res.write("<h1>Form Submited successfully</h1>");
//         res.end();
//     }
    
// }).listen(4000);

const fs=require("fs")
http.createServer((req, res)=>{
    fs.readFile("form.html", "utf-8", (err, data)=>{
        if(err){
            res.writeHead(500, {"Content-type":"text/plain"});
            res.write("internal server error");
            res.end();
            return;
        }else{
            if(req.url=="/"){
                res.writeHead(200, {"Content-type":"text/html"})
                res.write(data);
            }else if(req.url=="/submited" && req.method=="POST"){
                res.write("<h1>Form Submited</h1>")
            }else{
                res.writeHead(404, {"Content-type":"text/html"});
                res.write("<h1>404 Page Not Found</h1>");
            }
            
            res.end();
        }
    })
}).listen(3000);