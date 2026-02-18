const prompt = require("prompt-sync")();
const age = prompt("Enter age: ");
if(age < 18){
    console.log("person cannot vote")
}else{
    console.log("person can vote")
}