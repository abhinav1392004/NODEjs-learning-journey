const http=require("http");
const fs=require("fs");
const queryString=require("querystring");

http.createServer((req, res)=>{
    fs.readFile("form.html", "utf-8", (err, data)=>{
        if(err){
            res.writeHead(500, {"Content-type":"text/plain"});
            res.write("Interval server error");
            res.end();
            res.return();
        }else{
            if(req.url=="/"){
                res.writeHead(200, {"Content-type":"text/html"});
                res.write(data);
                res.end();
            }
            else if(req.url=="/submited"){
                let dataBody=[];
                req.on("data", (chunk)=>{
                    dataBody.push(chunk);
                });
                req.on("end",()=>{
                    let rowData=Buffer.concat(dataBody).toString();    // this wil give url incoded data
                    let readableData=queryString.parse(rowData);      // this will give data in object form
                    console.log(rowData);
                    console.log(readableData);
                    // fs.writeFileSync("formDataFileCreate.txt", JSON.stringify(readableData, null, 2));   // synchronus method
                    // fs.writeFileSync(readableData.Name+".txt", JSON.stringify(readableData, null, 2));   // synchronus method

                    fs.writeFile("formDataFileCreate2.txt", JSON.stringify(readableData), "utf-8", (err)=>{
                        if(err){
                            res.end("internal server error");
                            return false;
                        }
                    })

                })
                res.write("<h1>Form Submitted</h1>")
            }
            else{
                res.writeHead(404, {"Content-type":"text/plain"});
                res.write("Page Not Found !");
                res.end();
            }
        }
    })
}).listen(2300);