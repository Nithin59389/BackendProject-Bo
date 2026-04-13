const express = require("express");
const path = require("path");
const mongoose = require("mongoose");

const userRouter = require("./routes/users");

const app = express();
const PORT = 2000;

// 🔥 Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/blogfiy")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log("MongoDB Error ❌", err));

// middleware
app.use(express.urlencoded({ extended: false }));

// view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// routes
app.use("/user", userRouter);

app.get("/", (req, res) => {
  res.render("home");
});

app.listen(PORT, () => console.log("Server started on port 2000 🚀"));