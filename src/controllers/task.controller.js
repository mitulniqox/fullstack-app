
const asyncHandler = require("express-async-handler");
const Task = require("../models/task.model");


//create task
module.exports.createTask = asyncHandler(async (req, res) => {
    const task = await Task.create(req.body);
    res.status(201).json(task);
});

//get all tasks
module.exports.getAllTasks = asyncHandler(async (req, res) => {
    const tasks = await Task.find();
    res.status(200).json(tasks);
});

// get single task
module.exports.getSingleTask = asyncHandler(async (req, res) => {
    const task = await Task.findById(req.params.id);
    if (!task) {
        res.status(404).json({ message: "Task not found" });
    } else {
        res.status(200).json(task);
    }
});

// update task
module.exports.updateTask = asyncHandler(async (req, res) => {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!task) {
        res.status(404).json({ message: "Task not found" });
    } else {
        res.status(200).json(task);
    }
});

// delete task
module.exports.deleteTask = asyncHandler(async (req, res) => {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
        res.status(404).json({ message: "Task not found" });
    } else {
        res.status(200).json({ message: "Task deleted successfully" });
    }
});