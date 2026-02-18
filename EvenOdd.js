const prompt = require("prompt-sync")();
const n = prompt("Enter number: ");
if(n % 2 == 0){
    console.log("even number")
}
else{
    console.log("odd number")
}