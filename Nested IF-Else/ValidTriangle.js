//  Check whether a triangle is valid using angle values.
const prompt = require("prompt-sync")();

const a = Number(prompt("Enter first angle: "));
const b = Number(prompt("Enter second angle: "));
const c = Number(prompt("Enter third angle: "));

const angle = (a + b + c);

if(angle == 180){
    console.log("valid triangle");
}else{
    console.log("invalid triangle")
}