const prompt = require("prompt-sync")();
//  Check if a year is a leap year. 
const y = prompt("enter year: ");

if(y % 4 === 0){
    if(y % 100 === 0){
        if(y % 400 === 0){
            console.log("this is leap year")
        }else{
            console.log("not a leap year")
        }
    }else{
        console.log("leap year")
    }
}else{
    console.log("leap year")
}