const pool = require("../db");
const { validateTransition } = require("../validators/orderValidators");

function validateCreateOrderInput(data) {
  if (!data.customer) {
    throw new Error("Customer details are required");
  }

  const { name, contact } = data.customer;

  if (!name || name.trim().length < 2) {
    throw new Error("Customer name must be at least 2 characters");
  }

  if (!contact) {
    throw new Error("Mobile number is required");
  }


  const mobileRegex = /^[0-9]{10}$/;
  if (!mobileRegex.test(contact)) {
    throw new Error("Mobile number must be 10 digits");
  }

  if (!data.merchant || data.merchant.trim().length < 2) {
    throw new Error("Merchant name is required");
  }
}



async function createOrder(data) {
  validateCreateOrderInput(data);
  const now = new Date();

  const [result] = await pool.execute(
    `INSERT INTO orders
     (customer_name, customer_contact, merchant, status, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      data.customer.name.trim(),
      data.customer.contact,
      data.merchant.trim(),
      "created",
      now,
      now
    ]
  );

  const orderId = result.insertId; 

  await pool.execute(
    `INSERT INTO order_status_history
     (order_id, status, source, timestamp)
     VALUES (?, ?, ?, ?)`,
    [orderId, "created", "system", now]
  );

  return getOrderById(orderId);
}



async function updateOrderStatus(id, status, source) {
  const [rows] = await pool.execute(
    "SELECT status FROM orders WHERE id = ?",
    [id]
  );

  if (rows.length === 0) throw new Error("Order not found");

  if (!validateTransition(rows[0].status, status)) {
    throw new Error("Invalid status transition");
  }

  const now = new Date();

  await pool.execute(
    "UPDATE orders SET status = ?, updated_at = ? WHERE id = ?",
    [status, now, id]
  );

  await pool.execute(
    `INSERT INTO order_status_history
     (order_id, status, source, timestamp)
     VALUES (?, ?, ?, ?)`,
    [id, status, source, now]
  );

  return getOrderById(id);
}

async function getOrderById(id) {
  const [[order]] = await pool.execute(
    "SELECT * FROM orders WHERE id = ?",
    [id]
  );

  const [history] = await pool.execute(
    "SELECT status, source, timestamp FROM order_status_history WHERE order_id = ? ORDER BY timestamp",
    [id]
  );

  return { ...order, history };
}

async function getAllOrders() {
  const [orders] = await pool.execute(
    "SELECT * FROM orders ORDER BY updated_at DESC"
  );
  return orders;
}

module.exports = {
  createOrder,
  updateOrderStatus,
  getOrderById,
  getAllOrders
};
