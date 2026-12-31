const express = require("express");
const connectDB = require("./config/db");
const Student = require("./models/students");
const app = express();
app.use(express.json());
connectDB();
app.post("/students", async (req, res) => {
  const student = new student(req.body);
  await student.save();
  res.json(student);
});
app.get("/students", async (req, res) => {
  const student = await Student.find();
  res.json(student);
});
app.listen(3000, () => {
  console.log("server running on port 3000");
});