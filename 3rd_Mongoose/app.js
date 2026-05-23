// https://www.npmjs.com/package/mongodb                //npm MongoDB link
// https://mongoosejs.com/docs/guide.html               //Mongoose link
// https://expressjs.com/en/starter/hello-world.html    //Express link

// Terminal Commands --> npm init -y , npm install mongoose express@4
// http://localhost:3000

import mongoose from "mongoose";
import express from "express";
import { todo } from "./models/todo.js";

let conn = await mongoose.connect('mongodb://localhost:27017/todo');
// console.log(a);
console.log("MongoDB connected");

const app = express()
const port = 3000

let a = Math.floor((Math.random() * 45) + (5 * Math.random()));
app.get('/', (req, res) => {

    const newTodo = new todo({ title: "My first todo", content: "This is my first todo", status: false, days: a });
    newTodo.save();
    res.send('Hello World!')
})

app.get('/a', async(req, res) => {
    let todos = await todo.findOne({})
    console.log("Run")
    res.json({ title: todos.title, content: todos.content })
})


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})