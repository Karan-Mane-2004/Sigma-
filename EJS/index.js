const express = require("express");
const app = express(); // It internally requires the ejs
const path = require("path")
const port = 8080;

app.set("view engine","ejs"); 
app.get("/",(req,res)=>{
    res.render("home.ejs"); // render is used to send ejs files
    app.set("views", path.join(__dirname,"/views"));

})

app.get("/rolldice",(req,res)=>{
    let diceval = Math.floor(Math.random()*6)+1;
    res.render("rolldice.ejs",{num : diceval});
})

app.get("/ig/:instagram",(req,res)=>{
    let{username} = req.params;
    res.render("instagram.ejs",{username});
});



app.listen(port ,()=>{
    console.log(`Listening on port ${port}`);
})