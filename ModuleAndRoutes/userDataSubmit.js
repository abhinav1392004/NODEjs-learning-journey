const queryString=require("querystring");
const fs=require("fs");

function userDataSubmit(req, res){
    let dataBody=[];
    req.on("data", (chunks)=>{
        dataBody.push(chunks);
    });
    req.on("end", ()=>{
        let rowData=Buffer.concat(dataBody).toString();
        let readableData=queryString.parse(rowData);

        fs.writeFile("userFormDataFile.txt", JSON.stringify(readableData), "utf-8", (err)=>{
        if(err){
            res.write("internal server error");
            return false;
        }
        res.write("Data saved");
        res.end();
        });
    });
}
module.exports=userDataSubmit;