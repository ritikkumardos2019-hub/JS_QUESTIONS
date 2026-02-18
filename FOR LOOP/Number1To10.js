//  Print numbers from 1 to 10. 
const prompt = require("prompt-sync")();
const n = (prompt("Enter number : "));

let result = "";
for(let i = 1; i <= n;i++){
    // console.log(i+" ");
    result = result + i + " ";
}
console.log(result);