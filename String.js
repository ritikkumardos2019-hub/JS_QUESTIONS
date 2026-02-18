const prompt = require("prompt-sync")();
const str = prompt("Enter string: ");
if(str === ""){
    console.log("string is empty");
}else{
    console.log("string is not empty");
}