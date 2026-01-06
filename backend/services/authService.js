const pool = require("../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "my_secret_key"; 

async function login(username, password) {
  const [rows] = await pool.execute(
    "SELECT * FROM users WHERE username = ?",
    [username]
  );

  if (rows.length === 0) {
    throw new Error("Invalid credentials");
  }

  const user = rows[0];
  const match = await bcrypt.compare(password, user.password);

 

  if (!match) {
    throw new Error("Invalid credentials");
  }

  const token = jwt.sign(
    { id: user.id, username: user.username },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  return token;
}

module.exports = { login, JWT_SECRET };


