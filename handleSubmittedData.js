const http=require("http");
const fs=require("fs");
const queryString=require("querystring"); 

http.createServer((req, res)=>{
    fs.readFile("form.html", "utf-8", (err, data)=>{
        if(err){
            res.writeHead(500, {"content-type":"text/plain"});
            res.write("Internal server error");
            res.end();
            res.return();
        }else{
            if(req.url=="/"){
                res.writeHead(200, {"content-type":"text/html"});
                res.write(data);
                res.end();
            }else if(req.url=="/submited"){
                let dataBody=[];
                req.on("data", (chunk)=>{    // using data event to collects chunks
                    dataBody.push(chunk);
                });
                req.on("end", ()=>{         // using end events to use Bufferclass to concatinate all collected chunks
                    let rowData=Buffer.concat(dataBody).toString();
                    let readableData=queryString.parse(rowData);
                    // console.log(rowData);        // // this will gives URL-encoded form data 
                    console.log(readableData);     // this will gives readable form data 
                    res.write(JSON.stringify(readableData));
                    res.write(readableData.Name);  // res.write(`${readableData}`); this will not work bcz (readableData is object)
                })
                res.write("<h1>Form Submited</h1>");
            }else{
                res.writeHead(404, {"content-type":"text/html"});
                res.write("Page not Found !");
            }
        }
    })
}).listen(3200);


// querystring Node.js ka ek built-in module hai jo URL-encoded strings ko JavaScript object me convert karta hai 
// aur object ko URL-encoded string me convert bhi kar sakta hai.
// Name=Abhinav+Kumar&Email=test%40gmail.com -> Ye ek URL-encoded string hai. (+ → space ( ) and %40 → @)
