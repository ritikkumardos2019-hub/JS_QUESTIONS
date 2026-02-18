const prompt = require("prompt-sync")();
//  Find the largest of three numbers. 
const a = prompt("enter first number: ");
const b = prompt("enter second number: ");
const c = prompt("enter third number: ");

if(a > b ){
    if(a > c){
        console.log("a is largest: "+a);
    }else{
        console.log("c is largest: "+c)
    }
}else if(b > a) {
    if(b > c){
        console.log("b is largest: "+b);
    }
    else{
        console.log("c is largest: "+c);
    }
}
else{
    console.log("invalid")
}