// Print all keys of an object. 
const obj = {
    fname : "Ritik",
    lname : "kumar",
    age : 19,
    isActive : true,
    profession : "student",
}
for(let i in obj){
    console.log(i)
}
// const keys = Object.keys(obj);
// for(let i = 0;i<keys.length;i++){
//     console.log(keys[i])
// }