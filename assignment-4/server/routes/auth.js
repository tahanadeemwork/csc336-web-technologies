// POST /api/auth/register  -> create an account (password is hashed)
// POST /api/auth/login     -> check the password and return a token

const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { getDb } = require("../db");
const config = require("../config");

const router = express.Router();

const namePattern = /^[A-Za-z ]{3,}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordPattern = /^.{6,}$/;

router.post("/register", async function (req, res) {
  const { name, email, password } = req.body;

  if (!namePattern.test(name || "")) {
    return res
      .status(400)
      .json({
        error: "Enter your full name (letters and spaces, at least 3 letters)",
      });
  }
  if (!emailPattern.test(email || "")) {
    return res.status(400).json({ error: "Enter a valid email address" });
  }
  if (!passwordPattern.test(password || "")) {
    return res
      .status(400)
      .json({ error: "The password must be at least 6 characters" });
  }

  try {
    const users = getDb().collection("users");
    const cleanEmail = email.trim().toLowerCase();

    const existing = await users.findOne({ email: cleanEmail });
    if (existing) {
      return res
        .status(409)
        .json({ error: "This email is already registered" });
    }

    // Never store the password itself: store only its bcrypt hash
    const passwordHash = await bcrypt.hash(password, 10);

    await users.insertOne({
      name: name.trim(),
      email: cleanEmail,
      passwordHash: passwordHash,
      createdAt: new Date(),
    });

    res.status(201).json({ message: "Account created. You can now log in." });
  } catch (error) {
    res.status(500).json({ error: "Could not create the account" });
  }
});

router.post("/login", async function (req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Enter your email and password" });
  }

  try {
    const user = await getDb()
      .collection("users")
      .findOne({ email: email.trim().toLowerCase() });

    // The same message for "no such email" and "wrong password", on purpose
    if (!user) {
      return res.status(401).json({ error: "Wrong email or password" });
    }

    const passwordMatches = await bcrypt.compare(password, user.passwordHash);
    if (!passwordMatches) {
      return res.status(401).json({ error: "Wrong email or password" });
    }

    const token = jwt.sign(
      { userId: user._id.toString(), name: user.name },
      config.JWT_SECRET,
      { expiresIn: "2h" },
    );

    res.status(200).json({ token: token, name: user.name });
  } catch (error) {
    res.status(500).json({ error: "Could not log in" });
  }
});

module.exports = router;
