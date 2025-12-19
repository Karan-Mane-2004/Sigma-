// // // let btns = document.querySelectorAll("button");
// // // // console.dir(btns);
// // // // btn.onclick =function(){
// // // //     console.log("Buon was clicked!");
// // // // };

// // // for(btn of btns){
// // //     // btn.onclick=sayHello;
// // //     // btn.onmouseenter = function(){
// // //     //     console.log("You entered a mouse button.")
// // //     // };
// // //     // console.dir(btn)

// // //     btn.addEventListener("click",sayHello);
// // //     btn.addEventListener("click",sayName);
// // // }

// // // function sayHello(){
// // //     alert("Hello");
// // // }

// // // function sayName(){
// // //     alert("Karan Mane");
// // // }

// // // Activity
let btn = document.querySelector("button");

btn.addEventListener("click", function () {
  let h3 = document.querySelector("h3");
  let randomcolor = getRandomColor();
  h3.innerText = randomcolor;

  let div = document.querySelector("div");
  div.style.backgroundColor = randomcolor;

  console.log("color updated");
});

function getRandomColor() {
  let red = Math.floor(Math.random() * 255);
  let green = Math.floor(Math.random() * 255);
  let blue = Math.floor(Math.random() * 255);

  let color = `rgb(${red},${green},${blue})`;
  return color;
}

// // Mouse event
// // let btn = document.querySelector("button");
// // btn.addEventListener("dblclick",function(event) {
// //     console.log(event);
// //         console.log("button clicked");
// //     });
// // // Keybord event
// // let input = document.querySelector("input");
// // input.addEventListener("keyup",function(event){
// //     console.log("Code = ",event.code);
// //     if(event.code="ArrowUp"){
// //         console.log("Character moves Forword");
// //     } else if(event.code="ArrowDoun"){
// //         console.log("Character moves Dounword");
// //     }else if(event.code="ArrowLeft"){
// //         console.log("Character moves Left");
// //     }else if(event.code="ArrowRight"){
// //         console.log("Character moves Right");
// //     }
// // });

// form event
let form = document.querySelector("form");
form.addEventListener("submit", function (event) {
  event.preventDefault(); //It prvent's from submitting a form or performing action
  //    console.dir(form)
  let user = document.querySelector("#user");
  let pass = document.querySelector("#pass");
  console.log(user.value);
  console.log(pass.value);
  //   alert(`Hi ${user.value}, your password is set to ${pass.value}`);
});

// let user = document.querySelector("#user");

// user.addEventListener("change", function(){

//     console.log("change changed");
//     console.log("final vlaue = ",this.value);
// });

// user.addEventListener("input", function(){

//     console.log("change changed");
//     console.log("final vlaue = ",this.value);
// });

// let btn = document.querySelector("button");
// btn.addEventListener("click",function(){
//     btn.style.color="green";
// });

// let input = document.querySelector("input");
// let h2 = document.querySelector("h2");

// input.addEventListener("input", function () {
//   console.log(input.value);
//   h2.innerText = input.value;
// });
