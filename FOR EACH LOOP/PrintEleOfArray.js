// print all elements of an array using for each
const prompt = require("prompt-sync")();
const arr = prompt("enter array : ").split(",").map(Number); //prompt hamesha string deta hai 
// lekin jab hum .split(",") lagate hai to wo array me convert ho jata hai lekin iska type abhi 
// string hi hai isliye hum .map(number) ka use kar rhe hai taki hume iska type hume number me 
// mil sake

arr.forEach((num) => {
    console.log(num);
    console.log(typeof(num));
})
console.log("length of arr is: "+arr.length) // isse arr ka length nikalta hai