import { Pencil, RefreshCw, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import api from "../api";
import FormField from "../components/FormField";
import Message from "../components/Message";

const initialForm = {
  employeeNumber: "",
  grossSalary: "",
  totalDeduction: "",
  monthOfPayment: ""
};

function SalaryPage() {
  const [form, setForm] = useState(initialForm);
  const [salaries, setSalaries] = useState([]);
  const [editingId, setEditingId] = useState("");
  const [message, setMessage] = useState({ text: "", type: "success" });

  const netSalary = useMemo(() => {
    const gross = Number(form.grossSalary || 0);
    const deduction = Number(form.totalDeduction || 0);
    return gross - deduction;
  }, [form.grossSalary, form.totalDeduction]);

  const loadSalaries = async () => {
    const response = await api.get("/salaries");
    setSalaries(response.data);
  };

  useEffect(() => {
    loadSalaries().catch(() => setMessage({ text: "Could not load salary records", type: "error" }));
  }, []);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = editingId
        ? await api.put(`/salaries/${editingId}`, form)
        : await api.post("/salaries", form);
      setMessage({ text: response.data.message, type: "success" });
      setForm(initialForm);
      setEditingId("");
      loadSalaries();
    } catch (error) {
      setMessage({ text: error.response?.data?.message || "Could not save salary", type: "error" });
    }
  };

  const editSalary = (salary) => {
    setEditingId(salary.salaryId);
    setForm({
      employeeNumber: salary.employeeNumber,
      grossSalary: salary.grossSalary,
      totalDeduction: salary.totalDeduction,
      monthOfPayment: salary.monthOfPayment?.slice(0, 10)
    });
  };

  const deleteSalary = async (salaryId) => {
    if (!confirm("Delete this salary record?")) return;
    await api.delete(`/salaries/${salaryId}`);
    loadSalaries();
  };

  return (
    <section className="space-y-6">
      <form onSubmit={handleSubmit} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-xl font-bold text-ink">{editingId ? "Update Salary" : "Record Salary"}</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          <FormField label="Employee Number" name="employeeNumber" value={form.employeeNumber} onChange={handleChange} />
          <FormField label="Gross Salary" name="grossSalary" type="number" value={form.grossSalary} onChange={handleChange} />
          <FormField label="Total Deduction" name="totalDeduction" type="number" value={form.totalDeduction} onChange={handleChange} />
          <FormField label="Net Salary" name="netSalary" type="number" value={netSalary} onChange={() => {}} readOnly />
          <FormField label="Month of Payment" name="monthOfPayment" type="date" value={form.monthOfPayment} onChange={handleChange} />
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button className="btn-primary">
            {editingId ? "Update Salary" : "Save Salary"}
          </button>
          {editingId && (
            <button type="button" onClick={() => { setEditingId(""); setForm(initialForm); }} className="btn-ghost">
              Cancel
            </button>
          )}
        </div>
        <div className="mt-4">
          <Message text={message.text} type={message.type} />
        </div>
      </form>

      <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-ink">Salary Records</h3>
          <button onClick={loadSalaries} className="rounded-md bg-slate-100 p-2 text-slate-700 hover:bg-slate-200" title="Refresh">
            <RefreshCw size={18} />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="p-3">ID</th>
                <th className="p-3">Employee</th>
                <th className="p-3">Gross</th>
                <th className="p-3">Deduction</th>
                <th className="p-3">Net</th>
                <th className="p-3">Payment Month</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {salaries.map((salary) => (
                <tr key={salary.salaryId} className="border-b border-slate-100">
                  <td className="p-3 font-semibold">{salary.salaryId}</td>
                  <td className="p-3">{salary.firstName ? `${salary.firstName} ${salary.lastName}` : salary.employeeNumber}</td>
                  <td className="p-3">{salary.grossSalary}</td>
                  <td className="p-3">{salary.totalDeduction}</td>
                  <td className="p-3 font-semibold text-leaf">{salary.netSalary}</td>
                  <td className="p-3">{salary.monthOfPayment?.slice(0, 10)}</td>
                  <td className="flex gap-2 p-3">
                    <button onClick={() => editSalary(salary)} className="rounded-md bg-gold px-3 py-2 text-white" title="Edit">
                      <Pencil size={16} />
                    </button>
                    <button onClick={() => deleteSalary(salary.salaryId)} className="rounded-md bg-red-600 px-3 py-2 text-white" title="Delete">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default SalaryPage;
