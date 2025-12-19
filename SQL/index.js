const { faker } = require('@faker-js/faker');

// get the client
const mysql = require('mysql2');

const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}));
app.set("view engine", "ejs"); // Corrected 'wngine' to 'engine'
app.set("views", path.join(__dirname, "/views"));

// create the connection with database
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'test',
  password: 'Karan@2096'
});

// to generate random data
let getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(), // before version 9.1.0, use userName()
    faker.internet.email(),
    faker.internet.password(),
    faker.internet.phone()
  ];
};
//  home route
app.get("/", (req, res) => {
  let q = `SELECT COUNT(*) as count FROM user`; // Added alias 'as count'
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let count = result[0].count; // Used alias 'count'
      res.render("home.ejs", { count }); // Passed count as an object
    });
  } catch (err) {
    console.log(err);
    res.send("Some error in database");
  }
});

// Show route
app.get("/user",(req,res)=>{
  let q = `SELECT * FROM user`;
  try {
    connection.query(q, (err, users) => {
      if (err) throw err;
      res.render("showusers.ejs",{users});
    });
  } catch (err) {
    console.log(err);
    res.send("Some error in database");
  }
});


// Edit route
app.get("/user/:id/edit",(req,res)=>{
  let {id} = req.params;
  let q = `SELECT * FROM user WHERE id ='${id}'`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      // console.log(result);
      let user = result[0];
      res.render("edit.ejs", {user});

    });
  } catch (err) {
    console.log(err);
    res.send("Some error in database");
  }

})

// UPDATE ROUTE
app.patch("/user/:id", (req,res)=>{
  let {id} = req.params;
  let{password: formPass, username: newUsername} = req.body;
  let q = `SELECT * FROM user WHERE id ='${id}'`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let user = result[0]; 
      if(formPass != user.password){
        res.send("Wrong Password");
      }else{
        let q2 = `UPDATE user SET username ='${newUsername}' WHERE id ='${id}' `;
        connection.query(q2,(err, result)=>{
          if (err) throw err;
          // res.send(result);
          res.redirect("/user")
        })
      }
       });
  } catch (err) {
    console.log(err);
    res.send("Some error in database");
  }
})


app.listen(8080, () => {
  console.log("Server is listening on port 8080"); // Corrected 'Serever' to 'Server'
});

