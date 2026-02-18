// Print all numbers greater than 25 from an array.
const prompt = require("prompt-sync")();
const arr = [13,36,25,23,15,17,34,45,78,67];

for(let i = 0;i<arr.length;i++){
    if(arr[i] > 25){
        console.log(arr[i])
    }
}