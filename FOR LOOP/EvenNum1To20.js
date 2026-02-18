//  Print even numbers from 1 to 20. 
const prompt = require("prompt-sync")();
const n = prompt("Enter number : ");

// for(let i = 1;i<=n;i++){
//     if(i % 2 === 0){
//         console.log(i);
//     }
// }
for(let i = 2; i <= n; i+=2){
    console.log(i);
}