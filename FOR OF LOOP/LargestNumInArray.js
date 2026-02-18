//  Find the largest number in an array. 
const arr = [14,5,2,7,8,94,3];
let max = 0;

for(let i of arr){
    if(max < i){
        max = i;
    }
    
}
console.log("largest number in an array is : "+max)