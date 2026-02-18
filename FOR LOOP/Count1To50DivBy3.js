// . Count how many numbers between 1 and 50 are divisible by 3. 
const prompt = require("prompt-sync")();
const n = prompt("Enter number : ");

let count = 0;
for(let i = 1;i<=n;i++){
    if(i % 3 === 0){
        console.log(i);
        count++;
    }
    
}
console.log("total number between 1 and 50 is divisible by 3 is : "+count);