const express = require("express");
const app = express();

// console.dir(app);
let port = 3000;
app.listen(port, ()=>{
    console.log(`app is listening on port ${port}`);
});

app.get("/",(req,res)=>{
    res.send("Hello i am roots");
});
app.get("/:username/:id",(req,res)=>{
    let htmlStr = `<h1>Wellcome to the page of @${username}!</h1>`;
    res.send(htmlStr);
});
app.get("/search",(req,res)=>{
let {q} = req.query;
if(!q){
    res.send(`<h1> No search query found</h1>`)
}
res.send(`<h1>Search Results for query : ${q}</h1>`);
});



// app.get("/apple",(req,res)=>{
//     res.send("You contacted with apple path path");
// });

// app.get("/Orange",(req,res)=>{
//     res.send("You contacted with Orange path");
// });
// app.get("*",(req,res)=>{
//     res.send("This page or path does not exist");
// });
// app.use((req,res) =>{
//  console.log("Rquest received");
//  let code = "<h1>Fruits<ul><li>Mango</li><li>Orange</li><li>Mango</li><li>Banana</li></ul></h1>"
// res.send(code);
//     // console.log("Rquest received");
// });


