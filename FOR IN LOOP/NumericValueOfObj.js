//  Print only the numeric values from an object. 
const obj = {
    fname : "Ritik",
    lname : "Kumar",
    age : 19,
    roll_number : 78,
    marks : 70,
    gender : "male",
    profession : "Student",
    isActive : true,
}
for(let i in obj){
    if(typeof(obj[i]) === "number" ){
        console.log(obj[i])
    }
}