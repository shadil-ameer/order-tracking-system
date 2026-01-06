
const express = require("express");
const router = express.Router();
const service = require("../services/orderService");
const authenticate = require("../middleware/authMiddleware");

router.get("/", async (req, res) => {
  const orders = await service.getAllOrders();
  res.json(orders);
});

router.post("/", authenticate, async (req, res) => {
  try {
    const order = await service.createOrder(req.body);

    
    const io = req.app.get("io");
    if (io) io.emit("order_created", order);

    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put("/:id/status", authenticate, async (req, res) => {
  try {
    const order = await service.updateOrderStatus(
      req.params.id,
      req.body.status,
      req.body.source || "system"
    );

    const io = req.app.get("io");
    if (io) io.emit("order_updated", order);

    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  const order = await service.getOrderById(req.params.id);
  if (!order) return res.status(404).json({ error: "Order not found" });
  res.json(order);
});

module.exports = router;
