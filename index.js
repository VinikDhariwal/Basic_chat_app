const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chats.js");
const methodOverride = require("method-override");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
    console.log("connection successful");
}
main().catch(err => console.log(err));


// ================= ROUTES =================

// Index Route
app.get("/chats", async (req, res) => {
    let chats = await Chat.find();
    res.render("index.ejs", { chats });
});

// New Route
app.get("/chats/new", (req, res) => {
    res.render("new.ejs");
});

// Create Route
app.post("/chats", async (req, res) => {
    let { from, to, msg } = req.body;

    let newChat = new Chat({
        from,
        to,
        msg,
        created_at: new Date()
    });

    await newChat.save();
    res.redirect("/chats");
});

// Edit Route
app.get("/chats/:id/edit", async (req, res) => {
    let { id } = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs", { chat });
});

// Update Route
app.put("/chats/:id", async (req, res) => {
    let { id } = req.params;
    let { msg } = req.body;

    await Chat.findByIdAndUpdate(
        id, 
        { msg }, 
        {runValidators: true, new: true}
    );
    res.redirect("/chats");
});

//Delete Route
app.delete("/chats/:id", async(req,res)=>{
    let {id} = req.params;
    let deleted = await Chat.findByIdAndDelete(id);
    console.log(deleted);
    res.redirect("/chats");
})

app.listen(8080, () => {
    console.log("App is listening on port 8080");
});