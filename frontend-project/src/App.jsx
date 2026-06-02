import { useState } from "react";
import Layout from "./components/Layout";
import DepartmentPage from "./pages/DepartmentPage";
import EmployeePage from "./pages/EmployeePage";
import Login from "./pages/Login";
import ReportsPage from "./pages/ReportsPage";  
import SalaryPage from "./pages/SalaryPage";

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("epmsUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [activePage, setActivePage] = useState("employee");

  const handleLogin = (loggedInUser) => {
    localStorage.setItem("epmsUser", JSON.stringify(loggedInUser));
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    localStorage.removeItem("epmsUser");
    setUser(null);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const pages = {
    employee: <EmployeePage />,
    department: <DepartmentPage />,
    salary: <SalaryPage />,
    reports: <ReportsPage />
  };

  return (
    <Layout activePage={activePage} setActivePage={setActivePage} onLogout={handleLogout}>
      {pages[activePage]}
    </Layout>
  );
}

export default App;
