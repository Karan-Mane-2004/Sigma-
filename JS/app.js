// let color = "red";
// if (color == "red" ) {
//     console.log("Stop")
// }
// if (color == "yellow") {
//     console.log("wait for few minute ")
// }
// if (color == "green")  {
//     console.log("You can go now ")
// }
// let size = "M";
// if (size === "xl") {
//     console.log("Price is 250 Rs.")     
// }
// else if(size === "L"){
//     console.log("Price is 200 Rs.")
// }
// else if(size === "M"){
//     console.log("Price is 100 Rs.")
// }
// else{
//     console.log("Price is 50 Rs.")
// }



// let str = "apple";
// if(str[0]==="a" && str.length>3){
//     console.log("This is a good string.");
// }
// else{
//     console.log("This is not good string");
// }


// let num = 12;
// if(num%3===0 && (num+1==15) || (num-1==11) ){
//     console.log("safe");
// }
// else{
//     console.log("Unsaafe");
// }
// if(true){
//     console.log("true");
// }else{
//     console.log("false");
// }


// Switch Statement in JS

//let name = "karan";
//let name = "vishal";
// let name = "vivek";
// switch (name) {
//     case "karan":
//         console.log("Well-Come ",name)
//         break;
//     case "vishal":
//         console.log("Well-Come ", name)
//         break;
//     case "vivek":
//         console.log("Well-Come ",name)
//         break;

//     default:
//         console.log("You are not an member.")
//         break;
// }


// let day = 4;
// switch (day) {
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wedensday");
//         break;
//     case 4:
//         console.log("Thirsday");
//         break;
//     case 5:

    
//         console.log("Friday");
//         break;
//     case 6:
//         console.log("Saturday");
//         break;
//     case 7:
//         console.log("Sunday");
//         break;

//     default:
//         console.log("Please entered valid number")
//         break;
// }

// Alerts and Prompt
//  alert(" This is simple alert");
// console.error("Alert gb Message");
// console.warn("This is warning")

// let firstName = prompt("Enter first name");
// let lastName = prompt("Enter last name");
// // console.log("Well-Come",firstName,"",lastName,"!");
// let msg = "Well-Come" + " "+firstName+" "+lastName+"!";
// alert(msg)

// Assignment Question 1
// let num = 100;
// if(num%10===0){
//     console.log("good");
// }
// else{
//     console.log("Bad");
// }

// Assignment question 2
// let name = prompt("Enter you name");
// let age = prompt("Enter your age");
// let msg = name + " "+"is"+" "+age+" "+"year old.";
// alert(msg);

// Assignment question 3
// let quarter = 1;
// switch (quarter) {
//     case 1:
//         console.log("January , February , March");
//         break;
//     case 2:
//         console.log("April, May, June");
//         break;
//     case 3:
//         console.log("Juley, August, Septeber");
//         break;
//     case 4:
//         console.log("October, November, December");
//         break;
//     default:
//         console.log("Please enter a valid quarter ");
//         break;
// }

// Assignment question 4

// let str = "a hello karan ";
// if(str[0]=="A" || str[0]=="a"){
//     console.log("it is golden string");
// }
// else{
//     console.log("not golden");
// }

// let a = prompt("enter a number")
// let b = prompt("enter a number")
// let c = prompt("enter a number")
// if (a>b && a>c){
//     console.log("a is largest")
// }
// else if(b>a && b>c){
//     console.log("b is largest")

// }
// else{
//     console.log("c is largest");
// }


// let num1 = 37;
// let num2 = 47857;
// if((num1%10)==(num2%10)){
//     console.log("number have the same last digit which is ",num1%10);
// }
// else{
//     console.log("number don't have same the last digit");
// }


// String method's
// trim()
// let msg = "    Hello    ";
// let pass = prompt("Enter your password");
// console.log(pass.trim());

// let str = "karan";
// console.log(str.toUpperCase());
// console.log(str.toLowerCase());

// Method chaining 
// let names = "    karan mane ";
// console.log(names.toUpperCase().trim());


// slice()
// let msg = "Apna College";
// console.log(msg.slice(0,5));


// Replace 
// let str = "Ilovecoading";
// str.replace("love","do")
// console.log(str);

// let students = ["vivek","vishal","arjun"]



// let str = prompt("Enter a string");
// if(str.length == 0){
//     console.log("String is empty");
//     console.log(" value in string is : ",str);
// }
// else{
//     console.log("String is not empty");
//     console.log(" value in string is : ",str);
// }

// let str = "KaranDNYANeshwarMaNE";
// let idx = 7;
// if(str[idx] == str[idx].toLowerCase){
//     alert("Character is in LowerCase");
// }
// else{
//     alert("Character is not in LowerCase");
// }

// let str = prompt("Please Enter a string");
// console.log("Original String is ",str);
// console.log("String without spaces ",str.trim());

let arr = ["hello","o",23,64,99,-6];
let item = 64;
if(arr.indexOf(item) != -1){
    console.log("Element exist in array");
}
else{
    console.log("Element does not exist in array");

    
}