const express = require("express");
const app = express();
const port = 8080;
const path = require("path");

// to generate unique id's
const { v4: uuidv4 } = require('uuid');
uuidv4(); 

app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // Add this line to handle JSON data

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

let posts = [
    { id: uuidv4(), username: "apnacollege", content: "I learn mern stack" },
    { id: uuidv4(), username: "college_wallah", content: "we take neet/jee" },
    { id: uuidv4(), username: "karan", content: "I learn web development" }
];

app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
});

app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
});

app.post("/post", (req, res) => {
    let { username, content } = req.body;
    let ID = uuidv4(); // to generate new id after creating new post

    posts.push({ id: ID, username, content });
    res.redirect("/posts");
});

app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let newContent = req.body.content;
    let post = posts.find(p => p.id === id);
    if (post) {
        post.content = newContent;
        console.log(post);
        res.send("Patch request working");
    } else {
        res.status(404).send("Post not found");
    }
});

app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    console.log(id);
    let post = posts.find(p => p.id === id); 
    res.render("show.ejs", { post });
});

app.listen(port, () => {
    console.log("Listening to port : 8080");
});
