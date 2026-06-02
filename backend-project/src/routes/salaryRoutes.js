const express = require("express");
const pool = require("../../db");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT s.*, e.firstName, e.lastName, e.position
       FROM Salary s
       LEFT JOIN Employee e ON s.employeeNumber = e.employeeNumber
       ORDER BY s.monthOfPayment DESC, s.salaryId DESC`
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch salary records", error: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { employeeNumber, grossSalary, totalDeduction, monthOfPayment } = req.body;
    const netSalary = Number(grossSalary) - Number(totalDeduction);

    await pool.query(
      "INSERT INTO Salary (employeeNumber, grossSalary, totalDeduction, netSalary, monthOfPayment) VALUES (?, ?, ?, ?, ?)",
      [employeeNumber, grossSalary, totalDeduction, netSalary, monthOfPayment]
    );

    res.status(201).json({ message: "Salary recorded successfully" });
  } catch (error) {
    let message = "Failed to record salary";
    if (error.code === "ER_NO_REFERENCED_ROW_2") {
      message = "Employee number not found. Please create the employee first.";
    }
    res.status(500).json({ message, error: error.message });
  }
});

router.put("/:salaryId", async (req, res) => {
  try {
    const { employeeNumber, grossSalary, totalDeduction, monthOfPayment } = req.body;
    const netSalary = Number(grossSalary) - Number(totalDeduction);

    await pool.query(
      `UPDATE Salary
       SET employeeNumber = ?, grossSalary = ?, totalDeduction = ?, netSalary = ?, monthOfPayment = ?
       WHERE salaryId = ?`,
      [employeeNumber, grossSalary, totalDeduction, netSalary, monthOfPayment, req.params.salaryId]
    );

    res.json({ message: "Salary updated successfully" });
  } catch (error) {
    let message = "Failed to update salary";
    if (error.code === "ER_NO_REFERENCED_ROW_2") {
      message = "Employee number not found. Please create the employee first.";
    }
    res.status(500).json({ message, error: error.message });
  }
});

router.delete("/:salaryId", async (req, res) => {
  try {
    await pool.query("DELETE FROM Salary WHERE salaryId = ?", [req.params.salaryId]);
    res.json({ message: "Salary deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete salary", error: error.message });
  }
});

module.exports = router;
