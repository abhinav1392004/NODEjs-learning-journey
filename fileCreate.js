var fs=require("fs");   // fs- file system (its a module (core module)) - need to import these
const os=require("os");   // os module - core module


fs.writeFileSync("fileCreated.txt", `This file is created using following step
    Step1 : var fs=require("fs") -> import file system
        fs stands for File System.
        require("fs") Node.js ke built-in File System module ko import karta hai.
        Iski help se hum files create, read, update aur delete kar sakte hain.
    Step2 : writeFileSync() → File mein content write karta hai. File nahi hai toh create karta hai.
        "fileCreated.txt" → Us file ka naam jismein content likhna hai. `
);

// console.log(os.platform());
// console.log(os.hostname());
// console.log(os.cpus());     // Returns an array containing information about the computer's CPU, such as its model, speed, and usage time.


console.log("abc");  //   console is a object - global object - no need to import
console.log(process.cwd());   //
console.warn(`Used to display warning messages. It indicates that something might be wrong or needs attention, 
               but it doesn't necessarily stop program execution.`) 

// U can import global objects also
const {log, warn}=require('console');

log("Custom log");
warn("battery low!")