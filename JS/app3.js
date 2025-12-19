// // // const post ={
// // //     username : "@karanmane",
// // //     content : "This is my #first post",
// // //     likes : 150,
// // //     repost : 5,
// // //     tags : ["@vishal","@vivek"]
// // // };

// // // Guessing game
// // // User enter a max numver and tries to guess a random a generated num between 1 to max

// // const max = prompt("Ener the maximum number");

// // let random = Math.floor(Math.random() * max) + 1;
// // // console.log(random);
// // let guess = prompt("Guess the number");

// // while (true) {
// //     if (guess == "quit") {
// //         console.log("User quit");
// //         break;
// //     }

// //     if (guess == random) {
// //         console.log("You are right! Congrats!", random);
// //         break;
// //     }
// //     else if (guess < random) {
// //         guess=prompt("You guess was to small. Try again ");
        
// //     }
// //     else if(guess>=random){
// //         guess=prompt("You guess was to large. Try again ");
        
// //     }
// //     else {
// //         guess = prompt("Your guess was wrong, try again")
// //     }
// // }




// // Function in JS
// // function greet(){
// //     console.log("Hello!");
// // }
// // greet();


// // function rollDice(){
// //     let random = Math.floor(Math.random()*6)+1;
// //     console.log(random);
// // }
// // rollDice();
// // rollDice();
// // rollDice();



// // Function with arguments 
// // function printInfo(name, age){
// //     console.log(name, age);
// // }
// // printInfo("Karan",20);


// // function calAvg(a,b,c){
// //     let avg = (a+b+c)/3;
// //    console.log(avg);
// // }
// // calAvg(3,3,3);


// // function to print table of a gien number 

// // function printTabe(n){
// //     for(let i = n; i<=n*10; i+=n){
// //         console.log(i);
// //     }
// // }
// // printTabe(5);

// // return statement 

// // function printsum(n){
// //     let sum = 0;
// //     for(let i = 1; i<=n; i++){
// //         sum = sum +i
// //     }
// //     return sum;
// // }


// // function to concat strings 
// // let str = ["hi","hello","bye","!"];
// // function concat(str){
// //     let result = "";
// //     for(let i = 0; i<str.length; i++){
// //         result += str[i];
// //     }
// //     return result;
// // }

// //  set timeout funcion
// console.log("hi there");
// // setTimeout(()=>{
// //     console.log("Apna College");
// // },2000);
// // console.log("Wellcome to")

// // set Interval function
// let id = setInterval(()=>{
//         console.log("Apna College");
//     },2000);
// console.log(id);

// let id2 = setInterval(()=>{
//     console.log("Hello ");
// },2000);
// console.log(id2);


//  Assignment question 1
// const arrayAverage = (arr) =>{
//     let total = 0;
//     for(let number of arr){
//         total += number; 
//     }
//     return total / arr.length;
// };
// let arr=[1, 2, 3, 4, 5, 6];
// console.log(arrayAverage(arr));


// //  Assignment question 2
// const isEven = (n)=>n%2==0;


//  Assignment question 3

// const object ={
//     message: 'Hello, World!',

//     logMessage(){
//         console.log(this.message);
//     }
// };
// setTimeout(object.logMessage, 1000);

//  Assignment question 4

// let length = 4;
// function callback(){
//     console.log(this.length);
// }
// const object = {
//     length:5,
//     method(callback){
//         callback();
//     },
// };
// object.method(callback, 1, 2)


//  forEach function

// let arr = [1, 2, 3, 4, 5];
// let print = function(el){
//     console.log(el);
// };
// arr.forEach(print);
//  OR
// arr.forEach(function(el){
//     console.log(el);
// });
// // OR
// arr.forEach(function(el){
//     console.log(el);
// });



