const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "order_tracking",
  waitForConnections: true,
  connectionLimit: 10
});


(async () => {
  try {
    const connection = await pool.getConnection();
    console.log(" MySQL database connected successfully");
    connection.release();
  } catch (err) {
    console.error(" MySQL connection failed:", err.message);
  }
})();

module.exports = pool;
