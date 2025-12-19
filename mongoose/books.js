const mongoose = require("mongoose");

main()
.then( ()=>{
    console.log("connection succesful");
}) 
.catch(err => console.log(err));
// creation of connection with mongodb
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/amazon");
}

const bookSchema = mongoose.Schema({
title:{
    type: String,
    required:true,
},
author:{
    type:String
},
price:{
    type:Number
},
discount:{
    type:Number,
    default: 0,
}

});

const book = mongoose.model("book",bookSchema);

let book1 = new book({
    title:"Chemistry",
    //author:"RD sharma",
    price:280,
});

book1.save().then((res) =>{
    console.log(res);
}).catch((err) =>{
    console.log(err)
});