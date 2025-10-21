const Todo = require("../model/todo.model");

async function createToDo(req, res) {
    try {
        const { text } = req.body;
        if (!text) {
            return res.status(400).json({ message: "Text are required" });
        }
        const todo = new Todo({ text });
        await todo.save();
        return res.status(201).json({
            message: "To-Do item created successfully",
            todo: todo
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

async function getAllToDo(req, res) {
    try {
        const todos = await Todo.find();
        return res.status(200).json({ todos });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

async function updateToDo(req, res) {
    try {
        const id = req.params.id;
        const { text } = req.body;
        const todo = await Todo.findOne({ _id: id });
        if (!todo) {
            return res.status(404).json({ message: "To-Do item not found" });
        }
        const updatedTodo = await Todo.findByIdAndUpdate(id, { text }, { new: true });
        return res.status(200).json({
            message: "To-Do item updated successfully",
            updatedTodo: updatedTodo
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

async function deleteToDo(req, res) {
    try {
        const { id } = req.params;
        const todo = await Todo.findByIdAndDelete(id);
        if (!todo) {
            return res.status(404).json({ message: "To-Do item not found" });
        }
        return res.status(200).json({ message: "To-Do item deleted successfully" });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}
module.exports = {
    createToDo,
    getAllToDo,
    updateToDo,
    deleteToDo
};