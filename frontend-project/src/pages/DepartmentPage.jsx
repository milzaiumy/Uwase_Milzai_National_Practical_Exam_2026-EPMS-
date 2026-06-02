import { useState } from "react";
import api from "../api";
import FormField from "../components/FormField";
import Message from "../components/Message";

const initialForm = {
  departmentCode: "",
  departmentName: ""
};

function DepartmentPage() {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState({ text: "", type: "success" });

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await api.post("/departments", form);
      setMessage({ text: response.data.message, type: "success" });
      setForm(initialForm);
    } catch (error) {
      setMessage({ text: error.response?.data?.message || "Could not save department", type: "error" });
    }
  };

  return (
    <section className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
      <form onSubmit={handleSubmit} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-xl font-bold text-ink">Record Department</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <FormField label="Department Code" name="departmentCode" value={form.departmentCode} onChange={handleChange} />
          <FormField label="Department Name" name="departmentName" value={form.departmentName} onChange={handleChange} />
        </div>
        <div className="mt-5 space-y-3">
          <Message text={message.text} type={message.type} />
          <button className="btn-primary">
            Save Department
          </button>
        </div>
      </form>
      <aside className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="text-lg font-bold text-ink">Department Details</h3>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Register department code and department name before recording employees.
        </p>
      </aside>
    </section>
  );
}

export default DepartmentPage;
