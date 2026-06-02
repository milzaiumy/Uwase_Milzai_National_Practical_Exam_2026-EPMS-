import { Banknote, Building2, CalendarDays, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../api";
import Message from "../components/Message";

const periods = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" }
];

function StatCard({ icon: Icon, label, value, accent }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-500">{label}</span>
        <div className={`grid h-10 w-10 place-items-center rounded-md ${accent}`}>
          <Icon size={20} />
        </div>
      </div>
      <p className="mt-4 text-3xl font-bold text-ink">{value ?? 0}</p>
    </div>
  );
}

function ReportsPage() {
  const [period, setPeriod] = useState("daily");
  const [report, setReport] = useState(null);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const loadReport = async () => {
    setIsLoading(true);
    try {
      const response = await api.get(`/reports?period=${period}`);
      setReport(response.data);
      setMessage("");
    } catch (error) {
      setMessage("Could not generate report. Check that the backend and database are running.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadReport();
  }, [period]);

  const printReport = () => {
    const saved = localStorage.getItem("epmsUser");
    const user = saved ? JSON.parse(saved) : null;
    const doneBy = user?.name || user?.username || "Unknown";
    const createdOn = new Date().toLocaleString();

    const reportHtml = `
      <html>
        <head>
          <title>Payroll Report - ${period}</title>
          <meta name="viewport" content="width=device-width,initial-scale=1" />
          <style>
            :root{--ink:#111827;--brand:#0e7490;--muted:#6b7280}
            html,body{margin:0;padding:0;background:#f6f7fb;font-family:Inter, Arial, sans-serif;color:var(--ink)}
            .container{max-width:900px;margin:18px auto;background:#fff;padding:20px;border-radius:10px;box-shadow:0 8px 30px rgba(16,24,40,0.06)}
            .header{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #eef2f6;padding-bottom:12px}
            .brand{display:flex;align-items:center;gap:12px}
            .logo{width:56px;height:56px;border-radius:8px;background:linear-gradient(135deg,var(--brand),#075f67);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700}
            h1{margin:0;font-size:20px}
            .meta{font-size:13px;color:var(--muted)}
            .summary{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:16px}
            .card{background:#f8fafc;padding:12px;border-radius:8px;border:1px solid #eef2f6}
            .card strong{display:block;font-size:14px;color:var(--muted)}
            .card .value{font-size:20px;font-weight:700;color:var(--ink);margin-top:6px}
            table{width:100%;border-collapse:collapse;margin-top:18px}
            th,td{padding:10px;border-bottom:1px solid #eef2f6;text-align:left}
            th{background:#fbfdff;color:var(--muted);font-weight:600}
            .footer{margin-top:20px;border-top:1px dashed #eef2f6;padding-top:12px;color:var(--muted);font-size:13px;display:flex;justify-content:space-between}
            @media print{body{background:#fff} .container{box-shadow:none;border-radius:0} .no-print{display:none}}
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <div class="brand">
                <div class="logo">PM</div>
                <div>
                  <h1>PayMaster — Payroll Report</h1>
                  <div class="meta">Period: ${period}</div>
                </div>
              </div>
              <div style="text-align:right">
                <div class="meta">Done by: <strong>${doneBy}</strong></div>
                <div class="meta">Created on: <strong>${createdOn}</strong></div>
              </div>
            </div>

            <div class="summary">
              <div class="card">
                <strong>Available Employees</strong>
                <div class="value">${report?.employeeSummary?.totalEmployees ?? 0}</div>
              </div>
              <div class="card">
                <strong>Departments</strong>
                <div class="value">${report?.departmentSummary?.totalDepartments ?? 0}</div>
              </div>
              <div class="card">
                <strong>Salary Records</strong>
                <div class="value">${report?.salarySummary?.salaryRecords ?? 0}</div>
              </div>
              <div class="card">
                <strong>Total Net Salary</strong>
                <div class="value">${report?.salarySummary?.totalNetSalary ?? 0}</div>
              </div>
            </div>

            <h3 style="margin-top:18px">Salary Summary</h3>
            <table>
              <thead><tr><th>Metric</th><th>Value</th></tr></thead>
              <tbody>
                <tr><td>Gross Salary</td><td>${report?.salarySummary?.totalGrossSalary ?? 0}</td></tr>
                <tr><td>Total Deductions</td><td>${report?.salarySummary?.totalDeductions ?? 0}</td></tr>
                <tr><td>Net Salary</td><td>${report?.salarySummary?.totalNetSalary ?? 0}</td></tr>
              </tbody>
            </table>

            <div class="footer no-print">
              <div>Generated by PayMaster EPMS</div>
              <div>Powered by Mimi</div>
            </div>
          </div>
        </body>
      </html>
    `;

    const win = window.open("", "_blank", "width=900,height=700");
    if (!win) return alert("Unable to open print window. Please allow popups.");
    win.document.write(reportHtml);
    win.document.close();
    win.focus();
    setTimeout(() => { win.print(); }, 300);
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-ink">Payroll Reports</h2>
          <p className="text-sm text-slate-500">Daily, weekly and monthly employee, department and salary summaries</p>
        </div>
        <div className="flex items-center flex-wrap gap-3">
          <div className="flex rounded-md bg-slate-100 p-1">
            {periods.map((item) => (
              <button
                key={item.value}
                onClick={() => setPeriod(item.value)}
                className={`rounded-md px-4 py-2 text-sm font-semibold ${period === item.value ? "bg-brand text-white" : "text-slate-700"}`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <button onClick={loadReport} className="btn-primary">
            {isLoading ? "Generating..." : "Generate report"}
          </button>
          <button onClick={() => printReport()} className="btn-ghost">
            Print
          </button>
        </div>
      </div>

      <Message text={message} type="error" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={UserRound} label="Available Employees" value={report?.employeeSummary?.totalEmployees} accent="bg-brand/10 text-brand" />
        <StatCard icon={Building2} label="Departments" value={report?.departmentSummary?.totalDepartments} accent="bg-leaf/10 text-leaf" />
        <StatCard icon={CalendarDays} label="Salary Records" value={report?.salarySummary?.salaryRecords} accent="bg-amber-100 text-gold" />
        <StatCard icon={Banknote} label="Total Net Salary" value={report?.salarySummary?.totalNetSalary} accent="bg-slate-200 text-slate-700" />
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 text-lg font-bold text-ink">Salary Summary</h3>
        <div className="grid gap-4 md:grid-cols-3">
          <p className="rounded-md bg-slate-100 p-4 text-sm">
            Gross Salary<br />
            <strong className="text-xl text-ink">{report?.salarySummary?.totalGrossSalary ?? 0}</strong>
          </p>
          <p className="rounded-md bg-slate-100 p-4 text-sm">
            Total Deductions<br />
            <strong className="text-xl text-ink">{report?.salarySummary?.totalDeductions ?? 0}</strong>
          </p>
          <p className="rounded-md bg-slate-100 p-4 text-sm">
            Net Salary<br />
            <strong className="text-xl text-leaf">{report?.salarySummary?.totalNetSalary ?? 0}</strong>
          </p>
        </div>
      </div>
    </section>
  );
}

export default ReportsPage;
