import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

import Dashboard from "../pages/dashboard/Dashboard";
import MasterData from "../pages/master-data/MasterData";

import Persediaan from "../pages/transaksi/persediaan/Persediaan";
import StokMasuk from "../pages/transaksi/stok-masuk/StokMasuk";
import StokKeluar from "../pages/transaksi/stok-keluar/StokKeluar";

function DashboardLayout({ onLogout }) {
  const [activePage, setActivePage] = useState("Dashboard");
  const [isDeletedPage, setIsDeletedPage] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const renderPage = () => {
    switch (activePage) {
      case "Dashboard":
        return <Dashboard />;

      case "Master Data Bahan Baku":
        return <MasterData onDeletedPageChange={setIsDeletedPage} />;

      case "Persediaan Bahan Baku":
        return <Persediaan />;

      case "Stok Masuk":
        return <StokMasuk />;

      case "Stok Keluar":
        return <StokKeluar />;

      default:
        return (
          <div className="rounded-xl bg-white p-8 shadow-sm">
            <h1 className="text-xl font-bold text-gray-800">{activePage}</h1>

            <p className="mt-2 text-sm text-gray-500">
              Halaman ini akan kita bangun pada tahap berikutnya.
            </p>
          </div>
        );
    }
  };

  const handleNavigate = (page) => {
    if (page === "Logout") {
      onLogout();
      return;
    }

    setActivePage(page);
    setIsDeletedPage(false);
    setIsMobileOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-[#eeeeee]">
      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigate}
        isMobileOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
      />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        {!isDeletedPage && <Header onMenuClick={() => setIsMobileOpen(true)} />}

        <main className="min-w-0 flex-1 overflow-x-hidden p-4 md:p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
