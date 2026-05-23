// Generate a dummy data in this format in a collection called employees in a db called company

// {
//     name: "Harry",
//     salary: 45000000,
//     language: "Python",
//     city: "New York",
//     isManager: true
// }

// Generate 10 such records when a button called generate data is clicked!
// Create an Express app with mongoose to acheive it
// Everytime the button is clicked, you should clear the collection

import mongoose from "mongoose";
import express from "express";
import { company } from "./models/employee.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(
    import.meta.url)
const __dirname = path.dirname(__filename)


const app = express()
const port = 3000
app.use(express.static('public'));

let conn = await mongoose.connect('mongodb://localhost:27017/company');
console.log("MongoDB connected");

let arrName = ["Rohan", "Shubham", "Harsh", "Rahul"];
let arrSalary = [100000000, 3000000, 2220000, 2222333300];
const Name = Math.floor(Math.random() * arrName.length);
const Salary = Math.floor(Math.random() * arrSalary.length);

app.get('/index', (req, res) => {
    res.sendFile(path.join(__dirname, "templates", "index.html"))

});

app.get('/', (req, res) => {
    const newemployee = new company({ name: arrName[Name], salary: arrSalary[Salary], language: "New", city: "Saharanpur", isManager: true });
    newemployee.save();

})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})