// uses for...of loop and if else to check if an array contains a specific value.
const arr = [1,2,3,4,5,6,7,8,9];
let target = 5;
let found = false;
for(let i of arr){
    if(i === target){
        found = true;
        break;
    }
}
if(found){
    console.log("value found in array")
}else{
    console.log("value not found in array")
}