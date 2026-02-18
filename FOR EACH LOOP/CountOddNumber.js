// count how many odd numbers are in an array.
const arr = [5,4,6,7,3,2,1,11,13,17,2,19];
let count = 0;
arr.forEach((i) => {
    if(i % 2 !== 0){
        count++;
    }
    
})
console.log(count)