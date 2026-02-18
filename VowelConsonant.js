const prompt = require("prompt-sync")();
const ch = prompt("enter character : ");
if(ch == 'a'||ch == 'e'||ch == 'i'||ch == 'o'||ch=='u'||ch=='A'||ch=='E'||ch=='I'||ch=='O'||ch=='U'){
    console.log("this is vowel");
}
else{
    console.log("this is consonant");
}