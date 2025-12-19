const mongoose = require('mongoose');

//mongoose.connect('mongodb://127.0.0.1:27017/college');

main()
.then( ()=>{
    console.log("connection succesful");
}) 
.catch(err => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/college");
}
// to create srudent schema for db

const studSchema = new mongoose.Schema({
name:String,
email:String,
age:Number,
});

const Student = mongoose.model("Student",studSchema );
// To insert single entry
// const std1 = new Student({
// name:"karan",
// email:"karanmane2085@gmail.com",
// age:19
// });
// std1.save();


// To insert multiple entry
// Student.insertMany([
//   {name:"arjun", email:"arjun@gmail.com", age:18},
//   {name:"abhishek", email:"abhi@gmail.com", age:20},
//   {name:"pranav", email:"pranav@gamil.com", age:20},
// ]).then((res) =>{
//   console.log(res);
// });


// Student.updateOne({name:"arjun"},{age:56} ).then((res)=>{
//   console.log(res);
// })
// .catch((err)=>{
//   console.log(err);
// });


Student.deleteMany({name:"arjun"}).then(res =>{
  console.log(res);
})
.catch(err =>{
  console.log(err);
});
