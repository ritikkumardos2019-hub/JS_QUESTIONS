// . Count the number of vowels in a string. 
const prompt = require("prompt-sync")();
const str = prompt("enter string : ");

let count = 0;
for(let ch of str){
    if(ch == 'a'||ch=='e'||ch=='i'||ch=='0'||ch=='u'||ch=='A'||ch=='E'||ch=='I'||ch=='O'||ch=='U'){
        count++;
    }
}
console.log("Total vowel in string is : "+count)