// const arg = process.argv;
// console.log(arg);

//    TAKING intput using (process.argv);

// const http=require("http");
// const arg=process.argv;
// http.createServer((req, res)=>{
//     res.write("this is the dynamic port");
//     res.end();
// }).listen(arg[2])

//     TAKING input usingn (READLINES)

const readline=require("readline");

const rl=readline.createInterface({
    input : process.stdin,
    output : process.stdout
});
rl.question("Enter Your name :", (name)=>{
    console.log("Hello " + name);
    rl.close();
});