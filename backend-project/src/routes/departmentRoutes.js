const express = require("express");
const pool = require("../../db");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { departmentCode, departmentName } = req.body;
    await pool.query(
      "INSERT INTO Department (departmentCode, departmentName) VALUES (?, ?)",
      [departmentCode, departmentName]
    );
    res.status(201).json({ message: "Department recorded successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to record department", error: error.message });
  }
});

module.exports = router;
