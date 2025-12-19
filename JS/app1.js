// for(let i=1; i<=5;i++){
//     console.log(i
//     );
// }
// for(let i=5;i>=1;i--){
//     console.log(i);
// }
// Print a odd number from 1 to 15
// for(let i = 1; i<=15;i+=2){
//     console.log(i);
// }

// prind even numbers

// for(let i=2;i<=20;i=i+2){
//     console.group(i);
// }
// Multiplication table of 5
// let n = 5;
// for(let i = 1; i<=10;i++){
//     console.log(n*i);
// }
// or
// for(let i = 5; i<=50; i=i+5){
//     console.log(i);
// }

// Nested For Loop

// for(let i =1; i<=3; i++){
//     console.log("Outer Loop");
//     for(let j = 1; j<=3; j++){
//         console.log(j);
//     }
// }
// let i =1;
// while(i<=10){
//     console.log(i);
//     i++;
// }

// let i = 0;
// while(i<=20){
//     console.log(i);
//     i++;
// }


// This is the game for guessing our favourite movie.
// const FavMovi = "RRR";
// let guess = prompt("Guess my favourite movi");
// while((guess != FavMovi) ){
//     if(guess == "quit"){
//         console.log("You are quite frrom the Game")
//     }
//     guess = prompt("Your chocice is wrong. Enter your choice again");
// }
// if(guess == FavMovi){
//     console.log("Your gues is correct.");
// }else{
//     console.log("You are quite from the Game");
// }


// let i = 1;
// while (i<=5) {
//     if(i==3){
//         break;
//     }
//     console.log(i);
//     i++;
// }
// console.log("We used brak at 3");


// let fruits = ["Mango","apple","banana","litchi","orange"];
// fruits.push("pinyapple");
// for(let i = 0; i<fruits.length; i++){
//     console.log(i, fruits[i]);
// }

// let heroes =[["iron man","spider man"," thor"],["superman","wonder women"," flash"]];
// for(let i = 0; i<heroes.length;i++){
//     console.log(i, heroes[i], heroes[i].length);
//     for(let j= 0;j<heroes[i].length;j++){
//         console.log(`j=${j},${heroes[i][j]}`);
//     }

// }

// let student= [["karan",95],["vivek",97],["vishal",100]];
// for(let i = 0; i<student.length; i++){
//     console.log(`Information of student no ${i}`);
//     for(let j = 0; j<student[i].length; j++){
//         console.log(student[i][j]);
//     }
// }

// for of loop

// let fruits = ["apple","banana","mango","pinaple","chicku","orange"];
// for(fruit of fruits){
//     console.log(fruit);
// }

// Nested for of loop

let heroes = [
    ["Iron man","Captain America","Thor","Spiderman"],
    ["Ballveer","Shaktiman","Krish","Hatim"]
]

for(list of heroes){
    //console.log(list);
    for(hero of list){
        console.log(hero);
    }
}