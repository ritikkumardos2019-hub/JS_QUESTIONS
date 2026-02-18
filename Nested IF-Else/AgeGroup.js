//  Check if a person is child, adult, or senior based on age. 
const prompt = require("prompt-sync")();
const age = prompt("Enter age: ");

if(age < 18){
    console.log("person is child");
}else if(age >= 18 && age < 60){
    console.log("person is adult");
}else if(age >= 60) {
    console.log("person is senior")
}