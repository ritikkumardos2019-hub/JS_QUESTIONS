const prompt = require("prompt-sync")();
//  Check whether a number is divisible by both 3 and 5. 
const n = prompt("enter number: ");

if(n % 5 === 0){
    if(n % 3 === 0){
        console.log("number is divisible by 3 and 5 both");
    }else{
        console.log("number is not divisible by 3 and 5 both");
    }
}else{
    console.log("number is not divisible by 3 and 5 both")
}