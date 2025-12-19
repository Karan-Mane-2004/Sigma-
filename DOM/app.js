// let para1 = document.createElement('p');
// para1.innerText="Hey i'm red";
// document.querySelector('body').append(para1);
// para1.classList.add("red");


// let h3 = document.createElement('h3');
// h3.innerText="Hey i'm blue h3 ";
// document.querySelector('body').append(h3);
// h3.classList.add('blue');

// let div = document.createElement("div");
// let h1 = document.createElement("h1");
// let para2 = document.createElement("para2");
// h1.innerText="I'm in a div";
// para2.innerText="Mee TOO!";
// div.append(h1);
// div.append(para2);
// div.classList.add("box");
// document.querySelector('body').append(div);




// Assignment question's
// 1
let button = document.createElement("button");
let input = document.createElement("input");
button.innerText="Click,Me";
document.querySelector("body").append(input);
document.querySelector("body").append(button);

// 2
button.setAttribute("id","btn");
input.setAttribute("placeholder","username");

// 3
let btn = document.querySelector("#btn");
btn.classList.add("btnStyle");

// 4
let h1 = document.createElement("h1");
h1.innerHTML="<u>DOM Practice</u>";
document.querySelector("body").append(h1);

// 5
let p = document.createElement("p");
p.innerHTML=" Apna College<b> Delta </b>Practice."
document.querySelector("body").append(p);

