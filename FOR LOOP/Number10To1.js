//  Print numbers from 10 to 1. 
const prompt = require("prompt-sync")();
const n = prompt("Enter number : ");

for(let i = n;i >= 1;i--){
    console.log(i);
}