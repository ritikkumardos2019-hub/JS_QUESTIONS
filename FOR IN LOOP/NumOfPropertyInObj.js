//  Count the number of properties in an object.
const obj = {
    fname : "Ritik",
    lname : "kumar",
    age : 19,
    isActive : true,
    profession : "student",
}
let count = 0;
for(let i in obj){
    count++;
}
console.log("Total properties is : "+count);
