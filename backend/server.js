const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/assignmentDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Schema
const Assignment = mongoose.model("Assignment", {
  title: String,
  subject: String
});

// Routes
app.get("/assignments", async (req, res) => {
  const data = await Assignment.find();
  res.json(data);
});

app.post("/assignments", async (req, res) => {
  const newData = new Assignment(req.body);
  await newData.save();
  res.json(newData);
});

app.delete("/assignments/:id", async (req, res) => {
  await Assignment.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

app.listen(5000, () => console.log("Server running on port 5000"));