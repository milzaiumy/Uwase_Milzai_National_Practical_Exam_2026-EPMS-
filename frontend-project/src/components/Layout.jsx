import { Banknote, Building2, LogOut, UserRound, BarChart3 } from "lucide-react";

const navItems = [
  { key: "employee", label: "Employee", icon: UserRound },
  { key: "department", label: "Department", icon: Building2 },
  { key: "salary", label: "Salary", icon: Banknote },
  { key: "reports", label: "Reports", icon: BarChart3 }
];

function Layout({ activePage, setActivePage, onLogout, children }) {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="border-b border-slate-200 bg-white">
        <div className="container mx-auto flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-ink">PayMaster EPMS</h1>
            <p className="text-sm text-slate-500">Employee Payroll Management System</p>
          </div>
          <button onClick={onLogout} className="btn-primary">
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </header>

      <nav className="border-b border-slate-200 bg-white">
        <div className="container mx-auto grid grid-cols-2 gap-2 px-4 py-3 sm:grid-cols-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.key;
            return (
              <button
                key={item.key}
                onClick={() => setActivePage(item.key)}
                className={`nav-btn ${isActive ? "active" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 py-6">{children}</main>
    </div>
  );
}

export default Layout;
