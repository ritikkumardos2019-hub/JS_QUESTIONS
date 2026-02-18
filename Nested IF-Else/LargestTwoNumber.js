const prompt = require("prompt-sync")();
// Find the largest of two numbers. 
const a = prompt("Enter first number: ");
const b = prompt("Enter second number: ");
if(a > b){
    console.log("a is largest: "+a);
}
else{
    console.log("b is largest: "+b);
}