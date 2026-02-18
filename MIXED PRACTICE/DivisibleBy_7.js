// uses a loop to find numbers divisible by 7 between 1 and 100.
const prompt = require("prompt-sync")();
const number = prompt("Enter number : ");

for(let i = 1;i<=number;i++){
    if(i % 7 === 0){
        console.log(i)
    }
}