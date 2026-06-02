const express = require("express");
const pool = require("../../db");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const {
      employeeNumber,
      departmentCode,
      firstName,
      lastName,
      address,
      position,
      telephone,
      gender,
      hiredDate
    } = req.body;

    await pool.query(
      `INSERT INTO Employee
       (employeeNumber, departmentCode, firstName, lastName, address, position, telephone, gender, hiredDate)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [employeeNumber, departmentCode, firstName, lastName, address, position, telephone, gender, hiredDate]
    );

    res.status(201).json({ message: "Employee recorded successfully" });
  } catch (error) {
    let message = "Failed to record employee";
    if (error.code === "ER_NO_REFERENCED_ROW_2") {
      message = "Department code not found. Please create the department first.";
    } else if (error.code === "ER_DUP_ENTRY") {
      message = "Employee number already exists.";
    }
    res.status(500).json({ message, error: error.message });
  }
});

module.exports = router;
