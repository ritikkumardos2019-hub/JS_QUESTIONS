//  uses a loop and if else tto count even and odd numbers in an array.
const arr = [1,2,3,4,5,6,7,8,9,11,12,13];
let count = 0;
let counts = 0;
for(let i = 0;i<arr.length;i++){
    if(arr[i] % 2 === 0){
        count++;
    }else{
        counts++;
    }
}
console.log("total count of even number is : "+count);
console.log("total count of odd number is : "+counts)