// uses forEach loop and if else to print pass or fail for marks in an array;
const arr = [23,25,34,20,31,50,31];
let flag = false;
arr.forEach((marks) =>{
    if(marks > 30){
        console.log("pass : ",marks)
    }else{
    console.log("fail : ",marks)
    }   
})
