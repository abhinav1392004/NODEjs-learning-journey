const fs=require("fs");

// fs.readFile("Abhinav Kumar.txt", "utf-8", (err, data)=>{  // asynchronous
//     if(err){
//         console.log("Internal server error");
//     }else{
//         console.log(data);
//     }
// })
// console.log("File reading successful");

const data=fs.readFileSync("Abhinav Kumar.txt", "utf-8");
console.log(data);
console.log("File reading successful");


/*JavaScript is synchronous and single-threaded by default. Asynchronous behavior is provided by browser APIs or Node.js APIs together with the Event Loop.

Matlab:

👉 JavaScript khud normal mein ek-ek line chalati hai.

👉 Jab setTimeout(), fs.readFile(), fetch() jaisa kaam aata hai to ye kaam Browser ya Node.js ko de diya jata hai.

👉 Jab kaam complete ho jata hai, Event Loop callback ko JavaScript ke paas wapas bhej deta hai.

Isliye lagta hai ki JavaScript asynchronous hai, lekin actually asynchronous work Browser/Node.js handle karte hain, JavaScript nahi. 


Node.js ko generally asynchronous aur non-blocking runtime kaha jata hai, but ek important point hai:

👉 Node.js ke saare operations default asynchronous nahi hote.

Node.js dono provide karta hai:

fs.readFile("file.txt", "utf-8", (err, data) => {
    console.log(data);
});

console.log("Done");

const data = fs.readFileSync("file.txt", "utf-8");
console.log(data);

console.log("Done");
*/