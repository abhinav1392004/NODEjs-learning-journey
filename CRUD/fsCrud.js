const fs=require("fs");

fs.writeFileSync("demo.txt", "This file is created using fs.writeFile()");

let data=fs.readFileSync("demo.txt", "utf-8");
console.log(data);

fs.appendFileSync("demo.txt", " This content is Appended");

let dataAfterAppend=fs.readFileSync("demo.txt", "utf-8");
console.log(dataAfterAppend);

fs.unlinkSync("demo.txt");