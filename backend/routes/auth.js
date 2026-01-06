const express = require("express");
const router = express.Router();
const { login } = require("../services/authService");

router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    const token = await login(username, password);
    res.json({ token });
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
});

module.exports = router;
