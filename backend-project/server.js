const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./src/routes/authRoutes");
const departmentRoutes = require("./src/routes/departmentRoutes");
const employeeRoutes = require("./src/routes/employeeRoutes");
const salaryRoutes = require("./src/routes/salaryRoutes");
const reportRoutes = require("./src/routes/reportRoutes");

const app = express();
const PORT = process.env.PORT || 5001;

const corsOptions = {
  origin: true,
  methods: ["GET", "HEAD", "PUT", "PATCH", "POST", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
};

app.use(cors(corsOptions));
app.options("*", cors(corsOptions));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Employee Payroll Management System API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/salaries", salaryRoutes);
app.use("/api/reports", reportRoutes);

app.listen(PORT, () => {
  console.log(`EPMS backend running on http://localhost:${PORT}`);
});
