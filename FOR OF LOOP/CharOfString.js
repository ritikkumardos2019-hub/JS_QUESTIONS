//  Print each character of a string and count character.
const prompt = require("prompt-sync")();
const str = prompt("enter character : ");
let count = 0;
for(let ch of str){
    console.log(ch);
    count++
}
console.log("total count is : "+count)