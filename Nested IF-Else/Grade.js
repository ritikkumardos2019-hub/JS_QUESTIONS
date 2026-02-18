//  Check a student’s grade: 
// ● ≥90 → A 
// ● ≥75 → B 
// ● ≥50 → C 
// ● else → Fail
const prompt = require("prompt-sync")();
const n = prompt("Enter students marks: ");
if(n >= 90 && n < 101){
    console.log("grade A");
}else if(n >= 75 && n < 90){
    console.log("grade B");
}else if(n >= 50 && n < 75){
    console.log("grade C");
}else if(n > 0 && n < 50) {
    console.log("fail")
}else{
    console.log("invalid number")
}
