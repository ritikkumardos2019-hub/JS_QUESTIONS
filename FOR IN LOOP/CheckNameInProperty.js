//  Check if an object has a property named "name".
const obj = {
    fname : "Ritik",
    lname : "kumar",
    age : 19,
    isActive : true,
    profession : "student",
}
let flag = false;
for(let i in obj){
    if(i !== 'name'){
        flag = true;
        break;
    }
}
if(flag){
    console.log("key is not in object")
}else{
    console.log("key is in object")
}