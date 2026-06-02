import { LockKeyhole } from "lucide-react";
import { useState } from "react";
import api from "../api";
import Message from "../components/Message";

function Login({ onLogin }) {
  const [form, setForm] = useState({ username: "admin", password: "admin123" });
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await api.post("/auth/login", form);
      onLogin(response.data.user);
    } catch (error) {
      setMessage(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-[#edf3ff] px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-md bg-brand text-white">
            <LockKeyhole size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-ink">PayMaster Login</h1>
            <p className="text-sm text-slate-500">Human resource access</p>
          </div>
        </div>

        <div className="space-y-4">
          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-slate-700">Username</span>
            <input
              name="username"
              value={form.username}
              onChange={handleChange}
              className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-slate-700">Password</span>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
          </label>
          <Message text={message} type="error" />
          <button className="btn-primary w-full justify-center">
            Login
          </button>
        </div>
      </form>
    </div>
  );
}

export default Login;
