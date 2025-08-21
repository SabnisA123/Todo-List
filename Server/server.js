const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Todo = require("./models/Todo");
const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/testTodo", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB connection error:", err));

app.post("/add", async (req, res) => {
  try {
    const { task } = req.body;

    const savedData = await Todo.create({ task });

    res.status(201).send({
      message: "Data stored successfully",
      data: savedData,
    });
  } catch (err) {
    res.status(500).send({
      message: "Internal server error",
    });
  }
});

app.get("/get", async (req, res) => {
  try {
    const data = await Todo.find();

    res.status(200).json({ data });
  } catch (err) {
    res.status(500).send({
      message: "Internal server error",
    });
  }
});

app.put("/update/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const data = await Todo.findByIdAndUpdate({ _id: id }, { done: true });

    res.status(200).json({
      message: "Data Updated successfully",
      data: data,
    });
  } catch (err) {
    res.status(500).send({
      message: "Internal server",
    });
  }
});

app.delete("/delete/:id", async (req, res) => {
  try {
    const {id} = req.params;
    const data = await Todo.findByIdAndDelete({ _id: id });

    res.status(200).send({
      message: "Data deleted successfully",
      data: data,
    });
  } catch (err) {
    res.status(500).send("Internal server error");
  }
});

app.listen(3001, () => {
  console.log("Server running at 3001..");
});
