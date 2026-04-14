const express = require("express");
const cors = require("cors");
const taskRouter = require("./routes/task.routes");
const errorHandler = require("./middleware/error.middleware");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/task", taskRouter);


//error handling middleware
app.use(errorHandler);

module.exports = app;