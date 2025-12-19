// //  To-Do aplication 

// let todo = [];
// let req =prompt("Please enter your request");
// while(true){
//     if(req == "quit"){
//         console.log("quitting app");
//         break;
//     }
//     if(req =="list"){
//         console.log("______________");
//         for(let i =0; i<todo.length; i++){
//             console.log(i,todo[i]);
//         }
//         console.log("______________");
//     }
//     else if(req == "add"){
//      let task=   prompt("Please enter the task that you want to add :");
//      todo.push(task);
//      console.log("task added");
//     }
//     else if(req == "delete"){
//         let idx = prompt("Please enter the task index");
//         todo.splice(idx, 1);
//         console.log("Task Deleted");
//     }
//     else{
//         console.log("Please enter valid request")
//     }
//     req = prompt("Please enter your request");
// }





// Assigment Question 1
// let arr = [1,2,3,4,5,6,2,3];
// let num = 2;
// for(let i = 0; i<arr.length; i++){
//     if(arr[i] == num){
//         arr.splice(i,1);
//     }
// }
// console.log(arr);


// Assigment Question 4

// let num = prompt("Enter any number");
// let fact = 1;
// for(let i =1; i<=num; i++){
    
//     fact = fact*i;
//     console.log(`factorial of ${num} is ${fact}`);
// }



//  Object Literals

// let student = {
//     name :"Karan",
//     age :20,
//     marka : 94.4,
// };

// let student2 = ["karan",20,94.3];


let num = Math.floor(Math.random()*6)+1;
console.log(num);

