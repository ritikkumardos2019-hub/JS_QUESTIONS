//  Find the sum of numbers from 1 to 10. 
const prompt = require("prompt-sync")();
const n = (prompt("Enter number : "));

let sum = 0;
for(let i = 1;i<=n;i++){
    sum = sum + i;
}
console.log(sum);