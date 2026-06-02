const express = require("express");
const pool = require("../../db");

const router = express.Router();

const periodFilters = {
  daily: "DATE(?) = CURDATE()",
  weekly: "YEARWEEK(?, 1) = YEARWEEK(CURDATE(), 1)",
  monthly: "YEAR(?) = YEAR(CURDATE()) AND MONTH(?) = MONTH(CURDATE())"
};

function buildFilter(period, field) {
  return (periodFilters[period] || periodFilters.daily).replaceAll("?", field);
}

router.get("/", async (req, res) => {
  try {
    const period = req.query.period || "daily";
    const employeeFilter = buildFilter(period, "createdAt");
    const departmentFilter = buildFilter(period, "createdAt");
    const salaryFilter = buildFilter(period, "monthOfPayment");

    const [[employeeSummary]] = await pool.query(
      `SELECT COUNT(*) AS totalEmployees FROM Employee WHERE ${employeeFilter}`
    );
    const [[departmentSummary]] = await pool.query(
      `SELECT COUNT(*) AS totalDepartments FROM Department WHERE ${departmentFilter}`
    );
    const [[salarySummary]] = await pool.query(
      `SELECT COUNT(*) AS salaryRecords,
        COALESCE(SUM(grossSalary), 0) AS totalGrossSalary,
        COALESCE(SUM(totalDeduction), 0) AS totalDeductions,
        COALESCE(SUM(netSalary), 0) AS totalNetSalary
       FROM Salary WHERE ${salaryFilter}`
    );

    res.json({ period, employeeSummary, departmentSummary, salarySummary });
  } catch (error) {
    res.status(500).json({ message: "Failed to generate reports", error: error.message });
  }
});

module.exports = router;
