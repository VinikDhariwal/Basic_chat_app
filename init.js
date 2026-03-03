const mongoose = require("mongoose");
const Chat = require("./models/chats.js");

main()
 .then(()=>{
    console.log("Connection is successful");
 })
 .catch((err)=> console.log(err));
 
 async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
 }

 let defaultchats =[
    {
    from : "a",
    to : "b",
    msg : "hello",
    created_at : new Date()
    },
    {
    from : "c",
    to : "d",
    msg : "hola",
    created_at : new Date()
    },
    {
    from : "e",
    to : "f",
    msg : "hallo",
    created_at : new Date()
    },
];

Chat.insertMany(defaultchats);