// convert all string in an array to uppercase.
const arr = ["ritik","ravi","abhishek","ramveer","amnish"];
arr.forEach((str,index) => {
    arr[index] = str.toUpperCase();
})
console.log(arr)
