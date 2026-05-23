import mongoose from 'mongoose';
const todoSchema = new mongoose.Schema({
    // title: String,
    title: { type: String, required: true, default: "My Home Page" },

    content: String,
    status: Boolean,
    days: Number
});

export const todo = mongoose.model('todo', todoSchema);