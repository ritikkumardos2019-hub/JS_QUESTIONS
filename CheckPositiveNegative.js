const prompt = require("prompt-sync")();
const n = prompt("Enter number: ");
if(n < 0){
    console.log("negative number");
}else if(n > 0){
    console.log("positive number");
}else{
    console.log("number is zero")
}