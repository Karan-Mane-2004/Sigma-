function hello(){
    console.log("inside a demo function ");
    console.log("Hello");
}

function demo(){
    console.log("Calling hello function");
    hello();
}

console.log("Calling demo function ");
demo();
console.log("Done by, demo!");