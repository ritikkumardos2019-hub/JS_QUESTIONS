const prompt = require("prompt-sync")();
const T = prompt("Enter Temperature: ");
if(T > 30){
    console.log("temperature is hot");
}else if(T <= 30){
    console.log("temperture is cold")
}