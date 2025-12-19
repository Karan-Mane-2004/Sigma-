const express = require("express");
const app = express();
const ExpressError = require("./ExpressError");

const port = 8080;

// app.use((req,res,next)=>{
// console.log("Hi, i am middleware");
// next();
// });

// Middleware to print time of req time 
// app.use((req,res,next)=>{
//     req.time= new Date(Date.now()).toString();
//     console.log(req.method, req.hostname, req.path, req.time);
//     next();
// });

// app.use("/api",(req,res,next)=>{
//     let {token} =req.query;
//     if(token === "giveacces"){
//         next();
//     }else{
//         res.send("ACCESS DENIED")
//     }
// });
// app.get("/api",(req,res)=>{
//     res.send("Your data");
// });

// Passing multiple middleware
const checkToken =(req,res,next)=>{
    let {token} =req.query;
    if(token === "giveacces"){
        next();
    }else{
        // res.send("ACCESS DENIED ");
        throw new ExpressError(401,"ACCESS DENIED")
    }
};

app.get("/api",checkToken,(req,res)=>{
    res.send("Your data");
});


app.get("/",(req,res)=>{
    res.send("Hi, i am root");
});

app.get("/random",(req,res)=>{
    res.send("Hi, this is random page");
});

app.get("/err",(req,res)=>{
    abcd =abcd
});

// Creating an custom error for admin page
app.get("/admin",(req,res)=>{
    throw new ExpressError(403," Access to admin is forbidden")
})
// Creating Default Error Handeler
app.use((err, req, res, next)=>{
    console.log("------Error------");
    // next()  To call non error handling middleware
    // next(err);/* To continue execution
        //  and calling next error handling middleware*/

        let {status=500, message}=err;
    res.status(status).send(message);
});


// page not found middleware
// app.use((req,res)=>{
//     res.status(404).send("Page not Found");
// })





app.listen(port,()=>{
    console.log(`Server is listening on port ${port}`);
});


