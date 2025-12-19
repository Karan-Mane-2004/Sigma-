const express = require("express");
const app = express();
const port = 8080;
// To accept POST request data we need to use folowing two lines

app.use(express.urlencoded({extended:true}));// this line get data from url only
app.use(express.json()); // this line get data form different ways

app.get("/register",(req,res)=>{
    let {user,password}= req.query;
    res.send(`Standard GET response.Welcome ${user}`);
});
app.post("/register",(req,res)=>{
    let {user,password}= req.body;
    res.send(`Standard POST response. Welcome ${user}`);
});

app.listen(port, ()=>{
    console.log(`Listening to port ${port}`)
})