// const express = require("express");
// const cors = require("cors");
// const ordersRoute = require("./routes/orders");

// const app = express();

// app.use(cors());
// app.use(express.json());

// app.use("/orders", ordersRoute);

// app.get("/health", (req, res) => {
//   res.json({ status: "OK" });
// });

// module.exports = app;
// const authRoutes = require("./routes/auth");

// app.use("/auth", authRoutes);
const express = require("express");
const cors = require("cors");

const ordersRoute = require("./routes/orders");
const authRoutes = require("./routes/auth");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/orders", ordersRoute);

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

module.exports = app;
