const express = require("express");
const { createTask, getAllTasks, getSingleTask, updateTask, deleteTask } = require("../controllers/task.controller");

const taskRouter = express.Router();


taskRouter.post("/create", createTask);
taskRouter.get("/all-tasks", getAllTasks);
taskRouter.get("/single-task/:id", getSingleTask);
taskRouter.put("/update-task/:id", updateTask);
taskRouter.delete("/delete-task/:id", deleteTask);

module.exports = taskRouter;