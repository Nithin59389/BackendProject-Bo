const { Router } = require("express");
const User = require("../models/users");

const router = Router();

// 👉 Show signin page
router.get("/signin", (req, res) => {
  return res.render("signin");
});

// 👉 Show signup page
router.get("/signup", (req, res) => {
  return res.render("signup");
});

// 🔐 LOGIN (FIXED)
router.post("/signin", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.matchPassword(email, password); // ✅ FIX

    console.log("User:", user);

    return res.redirect("/");
  } catch (err) {
    return res.send(err.message);
  }
});

// ✅ SIGNUP
router.post("/signup", async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    await User.create({
      fullName,
      email,
      password,
    });

    return res.redirect("/");
  } catch (error) {
    console.error(error);
    return res.send("Error creating user");
  }
});

module.exports = router;