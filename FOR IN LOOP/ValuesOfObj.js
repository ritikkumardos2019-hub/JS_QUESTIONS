//  Print all values of an object.
const obj = {
    fname : "Ritik",
    lname : "kumar",
    age : 19,
    isActive : true,
    profession : "student",
}
for(let i in obj){
    console.log(obj[i]);
}