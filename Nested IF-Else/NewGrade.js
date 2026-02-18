const prompt = require("prompt-sync")();
const marks = prompt("Enter number : ");

if(marks >= 90 && marks < 101){
    console.log("grade A")
}
else if(marks >=70 && marks < 90){
    console.log("grade B")
}else if(marks >=0 && marks < 70){
    console.log("grade C")
}else{
    console.log("invalid number")
}