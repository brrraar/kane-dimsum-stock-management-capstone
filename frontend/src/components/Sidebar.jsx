import {
  FiGrid,
  FiBox,
  FiPackage,
  FiArrowDownCircle,
  FiArrowUpCircle,
  FiClipboard,
  FiClock,
  FiFileText,
  FiMessageCircle,
  FiTrendingUp,
  FiLogOut,
  FiX,
} from "react-icons/fi";

const menuGroups = [
  {
    title: "BERANDA",
    items: [{ label: "Dashboard", icon: FiGrid }],
  },
  {
    title: "MASTER DATA",
    items: [{ label: "Master Data Bahan Baku", icon: FiBox }],
  },
  {
    title: "TRANSAKSI",
    items: [
      { label: "Persediaan Bahan Baku", icon: FiPackage },
      { label: "Stok Masuk", icon: FiArrowDownCircle },
      { label: "Stok Keluar", icon: FiArrowUpCircle },
      { label: "Stok Opname", icon: FiClipboard },
    ],
  },
  {
    title: "INFORMASI",
    items: [
      { label: "Riwayat Stok", icon: FiClock },
      { label: "Laporan Stok", icon: FiFileText },
      { label: "Chatbot AI", icon: FiMessageCircle },
      { label: "Prediksi Penjualan", icon: FiTrendingUp },
    ],
  },
];

function Sidebar({ activePage, onNavigate, isMobileOpen = false, onClose }) {
  const handleNavigate = (page) => {
    onNavigate(page);
    onClose?.();
  };

  return (
    <>
      {/* Overlay Mobile */}
      {isMobileOpen && (
        <button
          type="button"
          aria-label="Tutup sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[280px] shrink-0 flex-col border-r border-gray-200 bg-white shadow-xl transition-transform duration-300 md:sticky md:top-0 md:z-30 md:h-screen md:w-[260px] md:translate-x-0 md:shadow-none ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="relative flex h-[84px] shrink-0 items-center justify-center bg-[#a00000]">
          <div className="text-center text-white">
            <h1 className="font-serif text-3xl font-bold leading-none tracking-tight">
              KanE
            </h1>
            <span className="text-[11px] tracking-[2px]">DIMSUM</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg p-2 text-white transition hover:bg-white/15 md:hidden"
            aria-label="Tutup menu"
          >
            <FiX size={22} />
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 space-y-6 overflow-y-auto px-4 py-6">
          {menuGroups.map((group) => (
            <div key={group.title}>
              <h2 className="mb-3 px-2 text-[11px] font-bold tracking-[1.2px] text-gray-400">
                {group.title}
              </h2>

              <div className="space-y-1.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activePage === item.label;

                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleNavigate(item.label)}
                      className={`group relative flex w-full items-center gap-3.5 rounded-xl px-3.5 py-3 text-left text-sm transition-all duration-200 ${
                        isActive
                          ? "bg-[#a00000] font-semibold text-white shadow-md shadow-red-900/20"
                          : "font-medium text-gray-600 hover:bg-red-50 hover:text-[#a00000]"
                      }`}
                    >
                      <Icon
                        className={`h-[19px] w-[19px] shrink-0 transition-transform duration-200 ${
                          isActive
                            ? "text-white"
                            : "text-gray-500 group-hover:scale-110 group-hover:text-[#a00000]"
                        }`}
                      />

                      <span className="leading-snug">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Logout */}
        <div className="shrink-0 border-t border-gray-100 p-4">
          <button
            type="button"
            onClick={() => handleNavigate("Logout")}
            className="flex w-full items-center gap-3.5 rounded-xl px-3.5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
          >
            <FiLogOut className="h-5 w-5" />
            <span>Keluar</span>
          </button>

          <p className="mt-3 text-center text-[10px] text-gray-400">
            Kane Dimsum Management System
          </p>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
