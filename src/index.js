require("./db/migrate");
const express = require("express");
const app = express();
require("dotenv").config();

app.use(express.json());

// Routes
const userRoutes = require("./routes/user.routes");
app.use("/api/users", userRoutes);

const recordRoutes = require("./routes/record.routes");
app.use("/api/records", recordRoutes);

const dashboardRoutes = require("./routes/dashboard.routes");
app.use("/api/dashboard", dashboardRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Finance Backend Running ✅" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
