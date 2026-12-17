const http=require("http");

const userData=[
    {
        name:"Abhinav Kumar",
        age:21,
        email:"kumabhi139@gmail.com"
    },
    {
        name:"Mahima Patel",
        age:19,
        email:"mahipatel@gmail.com"
    },
    {
        name:"Anamika Patel",
        age:23,
        email:"anamikaPatel231@gmail.com"
    }
]

http.createServer((req, res)=>{
    res.setHeader("Content-Type", "application/json");
    res.write(JSON.stringify(userData));
    res.end();
}).listen("4400");