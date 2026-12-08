import { useState } from "react";
import BrandLogo from "./components/BrandLogo";
import DashboardLayout from "./components/DashboardLayout";
import Login from "./pages/login/Login";

function App() {
  const [currentPage, setCurrentPage] = useState("splash");
  const [token, setToken] = useState(localStorage.getItem("token"));

  const handleLogin = (t) => {
    setToken(t);
    setCurrentPage("dashboard");
  };

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:5001/api/auth/logout", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch (e) {}
    localStorage.removeItem("token");
    setToken(null);
    setCurrentPage("login");
  };

  if (currentPage === "dashboard") {
    return <DashboardLayout onLogout={handleLogout} />;
  }

  if (currentPage === "login") {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center gap-12 bg-[#a00000]">
      <BrandLogo size="large" />

      <button
        onClick={() => setCurrentPage("login")}
        className="rounded-lg bg-white px-10 py-3 text-sm font-semibold text-[#a00000] shadow-lg transition duration-200 hover:bg-gray-100 active:scale-95"
      >
        Masuk
      </button>
    </main>
  );
}

export default App;
