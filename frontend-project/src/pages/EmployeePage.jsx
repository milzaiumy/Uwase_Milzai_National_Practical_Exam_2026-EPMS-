import { useState } from "react";
import api from "../api";
import FormField from "../components/FormField";
import Message from "../components/Message";

const initialForm = {
  employeeNumber: "",
  departmentCode: "",
  firstName: "",
  lastName: "",
  address: "",
  position: "",
  telephone: "",
  gender: "",
  hiredDate: ""
};

function EmployeePage() {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState({ text: "", type: "success" });

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await api.post("/employees", form);
      setMessage({ text: response.data.message, type: "success" });
      setForm(initialForm);
    } catch (error) {
      setMessage({ text: error.response?.data?.message || "Could not save employee", type: "error" });
    }
  };

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-xl font-bold text-ink">Record Employee</h2>
      <form onSubmit={handleSubmit}>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <FormField label="Employee Number" name="employeeNumber" value={form.employeeNumber} onChange={handleChange} />
          <FormField label="Department Code" name="departmentCode" value={form.departmentCode} onChange={handleChange} />
          <FormField label="First Name" name="firstName" value={form.firstName} onChange={handleChange} />
          <FormField label="Last Name" name="lastName" value={form.lastName} onChange={handleChange} />
          <FormField label="Address" name="address" value={form.address} onChange={handleChange} />
          <FormField label="Position" name="position" value={form.position} onChange={handleChange} />
          <FormField label="Telephone" name="telephone" value={form.telephone} onChange={handleChange} />
          <FormField label="Gender" name="gender" value={form.gender} onChange={handleChange} options={["Male", "Female"]} />
          <FormField label="Hired Date" name="hiredDate" type="date" value={form.hiredDate} onChange={handleChange} />
        </div>
        <div className="mt-5 space-y-3">
          <Message text={message.text} type={message.type} />
          <button className="btn-primary">
            Save Employee
          </button>
        </div>
      </form>
    </section>
  );
}

export default EmployeePage;
