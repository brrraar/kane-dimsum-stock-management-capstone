import { useState } from "react";
import BrandLogo from "./components/BrandLogo";
import DashboardLayout from "./components/DashboardLayout";
import Login from "./pages/login/Login";

function App() {
  const [currentPage, setCurrentPage] = useState("splash");

  if (currentPage === "dashboard") {
    return <DashboardLayout onLogout={() => setCurrentPage("login")} />;
  }

  if (currentPage === "login") {
    return <Login onLogin={() => setCurrentPage("dashboard")} />;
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
