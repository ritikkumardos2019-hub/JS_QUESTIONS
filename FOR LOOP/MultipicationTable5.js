//  Print the multiplication table of 5. 
const prompt = require("prompt-sync")();
const n = prompt("Enter number : ");

let mult = 1;
for(let i = 1;i<=10;i++){
    mult = n*i; 
    console.log("5 x "+i+" = "+mult);
}
// console.log(mult)