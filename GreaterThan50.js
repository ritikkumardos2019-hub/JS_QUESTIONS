const prompt = require("prompt-sync")();
const n = prompt("Enter number: ");
if(n > 50){
    console.log("number is greater than 50")
}else{
    console.log("number is not greater than 50")
}