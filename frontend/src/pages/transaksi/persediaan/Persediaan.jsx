import { useEffect, useMemo, useState } from "react";
import {
  FiSearch,
  FiAlertCircle,
  FiChevronLeft,
  FiChevronRight,
  FiChevronsLeft,
  FiChevronsRight,
  FiPackage,
  FiRefreshCw,
  FiCheckCircle,
} from "react-icons/fi";
import api from "../../../services/api";

const API_ORIGIN = (
  import.meta.env.VITE_API_URL || "http://localhost:3000/api"
).replace(/\/api\/?$/, "");

const getImageUrl = (image) => {
  if (!image) return "";

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  return `${API_ORIGIN}${image.startsWith("/") ? "" : "/"}${image}`;
};

function StatusBadge({ status }) {
  const styles = {
    Tersedia: "border-green-300 bg-green-100 text-green-700",
    Menipis: "border-yellow-300 bg-yellow-100 text-yellow-700",
    Habis: "border-red-300 bg-red-100 text-red-700",
    Aman: "border-green-300 bg-green-100 text-green-700",
    Kedaluwarsa: "border-red-300 bg-red-100 text-red-700",
  };

  return (
    <span
      className={`inline-flex min-w-[72px] justify-center rounded-lg border px-3 py-1 text-xs font-medium ${
        styles[status] || "border-gray-300 bg-gray-100 text-gray-600"
      }`}
    >
      {status}
    </span>
  );
}

function BatchExpiryWarning({ batches = [], unit }) {
  const warningBatches = batches.filter(
    (batch) =>
      batch.expiryStatus === "Kedaluwarsa" ||
      batch.expiryStatus === "Segera Kedaluwarsa",
  );

  if (batches.length === 0) {
    return <span className="text-xs text-gray-400">Belum ada batch</span>;
  }

  if (warningBatches.length === 0) {
    return (
      <div className="inline-flex items-center gap-1.5 rounded-lg border border-green-200 bg-green-50 px-2.5 py-1.5 text-xs font-medium text-green-700">
        <FiCheckCircle size={14} />
        Semua batch aman
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[260px] space-y-2">
      {warningBatches.map((batch) => {
        const expired = batch.expiryStatus === "Kedaluwarsa";

        return (
          <div
            key={batch.id}
            className={`mx-auto w-full max-w-[160px] rounded-lg border p-1.5 ${
              expired
                ? "border-red-200 bg-red-50"
                : "border-amber-200 bg-amber-50"
            }`}
          >
            <div className="flex items-center gap-1">
              <FiAlertCircle
                size={12}
                className={expired ? "text-red-600" : "text-amber-600"}
              />

              <span
                className={`text-[9.2px] font-bold ${
                  expired ? "text-red-700" : "text-amber-700"
                }`}
              >
                {expired ? "Batch Kedaluwarsa" : "Batch Segera Kedaluwarsa"}
              </span>
            </div>

            <p className="mt-1 text-[10px] font-semibold text-heading">
              {batch.batchCode || `Batch #${batch.id}`}
            </p>

            <p
              className={`mt-1 text-[9px] font-semibold ${
                expired ? "text-red-700" : "text-amber-700"
              }`}
            >
              {expired
                ? batch.daysRemaining == null
                  ? "Sudah kedaluwarsa"
                  : `Lewat ${Math.abs(batch.daysRemaining)} hari`
                : batch.daysRemaining === 0
                  ? "Kedaluwarsa hari ini"
                  : `${batch.daysRemaining} hari lagi`}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function InventoryDetail({ material, onBack }) {
  return (
    <section className="mx-auto max-w-[850px] overflow-hidden rounded-xl border border-app-border bg-app-card shadow-sm">
      <div className="flex h-14 items-center gap-3 bg-primary px-5 text-white">
        <button
          type="button"
          onClick={onBack}
          className="rounded-lg p-1 transition hover:bg-white/15"
          aria-label="Kembali"
        >
          <FiChevronLeft size={25} />
        </button>

        <h1 className="text-base font-semibold">Detail Bahan Baku</h1>
      </div>

      <div className="space-y-5 p-5 md:p-7">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-[120px_1fr]">
          <div className="flex h-32 items-center justify-center overflow-hidden rounded-xl border border-app-border bg-app-bg">
            {material.image ? (
              <img
                src={material.image}
                alt={material.name}
                className="h-full w-full object-contain p-2"
              />
            ) : (
              <FiPackage size={42} className="text-gray-300" />
            )}
          </div>

          <div className="grid grid-cols-1 gap-3">
            <div>
              <label className="mb-1 block text-xs text-default">
                Nama Bahan
              </label>
              <div className="rounded-lg border border-app-border bg-app-bg px-3 py-2.5 text-sm font-medium text-heading">
                {material.name}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs text-default">Kode</label>
              <div className="rounded-lg border border-app-border bg-app-bg px-3 py-2.5 text-sm font-medium text-heading">
                {material.code}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs text-default">
              Stok Saat Ini
            </label>
            <div className="rounded-lg border border-app-border bg-app-bg px-3 py-2.5 text-sm font-medium text-heading">
              {material.quantity} {material.unit}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs text-default">
              Stok Minimum
            </label>
            <div className="rounded-lg border border-app-border bg-app-bg px-3 py-2.5 text-sm font-medium text-heading">
              {material.minimumStock} {material.unit}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs text-default">
              Status Stok
            </label>
            <div className="flex min-h-[42px] items-center rounded-lg border border-app-border bg-app-bg px-3">
              <StatusBadge status={material.status} />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs text-default">
              Stok Kedaluwarsa
            </label>
            <div className="rounded-lg border border-app-border bg-app-bg px-3 py-2.5 text-sm font-medium text-heading">
              {material.expiredQuantity} {material.unit}
            </div>
          </div>
        </div>

        <div className="border-t border-app-border pt-4">
          <h2 className="mb-3 text-sm font-semibold text-primary">
            Informasi Kedaluwarsa
          </h2>

          {material.batches.length === 0 ? (
            <div className="rounded-lg bg-app-bg p-5 text-center text-sm text-default">
              Belum ada informasi batch persediaan.
            </div>
          ) : (
            <div className="space-y-3">
              {material.batches.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-3 rounded-lg border border-app-border bg-primary-light/40 p-4 sm:flex-row sm:items-center"
                >
                  <div className="space-y-2 text-xs text-default">
                    <p className="font-semibold text-heading">
                      {item.batchCode || `Batch #${item.id}`}
                    </p>

                    <p>Stok Masuk: {item.stockIn || "-"}</p>

                    <p>
                      Sisa Jumlah: {item.quantity} {material.unit}
                    </p>

                    <p>Kedaluwarsa: {item.expiryDate || "Tidak ditentukan"}</p>
                  </div>

                  <StatusBadge status={item.status} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Persediaan() {
  const [inventory, setInventory] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchInventory = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/inventory", {
        params: { search },
      });

      const data = response.data.data || [];

      setInventory(
        data.map((item) => ({
          ...item,
          image: getImageUrl(item.image),
          quantity: Number(item.quantity || 0),
          minimumStock: Number(item.minimumStock || 0),
          expiredQuantity: Number(item.expiredQuantity || 0),
          batches: (item.batches || []).map((batch) => ({
            ...batch,
            quantity: Number(batch.quantity || 0),
            daysRemaining:
              batch.daysRemaining == null ? null : Number(batch.daysRemaining),
          })),
        })),
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Gagal mengambil data persediaan bahan baku.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, [search]);

  const handleSelectMaterial = async (material) => {
    try {
      setError("");

      const response = await api.get(`/inventory/${material.id}`);
      const item = response.data.data;

      setSelectedMaterial({
        ...item,
        image: getImageUrl(item.image),
        quantity: Number(item.quantity || 0),
        minimumStock: Number(item.minimumStock || 0),
        expiredQuantity: Number(item.expiredQuantity || 0),
        batches: (item.batches || []).map((batch) => ({
          ...batch,
          quantity: Number(batch.quantity || 0),
        })),
      });
    } catch (err) {
      setError(
        err.response?.data?.message || "Gagal mengambil detail persediaan.",
      );
    }
  };

  const filteredInventory = useMemo(() => inventory, [inventory]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredInventory.length / rowsPerPage),
  );

  const displayedInventory = filteredInventory.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage,
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  if (selectedMaterial) {
    return (
      <InventoryDetail
        material={selectedMaterial}
        onBack={() => setSelectedMaterial(null)}
      />
    );
  }

  return (
    <section className="rounded-xl border border-app-border bg-app-card p-4 shadow-sm md:p-6">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full sm:max-w-[420px]">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-default" />

          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setCurrentPage(1);
            }}
            placeholder="Tulis Bahan..."
            className="h-10 w-full rounded-lg border border-app-border bg-app-card pl-10 pr-4 text-sm text-default outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary-light"
          />
        </div>

        <button
          type="button"
          onClick={fetchInventory}
          className="flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-8 text-sm font-medium text-white transition hover:bg-primary-hover"
        >
          <FiSearch size={16} />
          Cari
        </button>

        <button
          type="button"
          onClick={fetchInventory}
          disabled={loading}
          className="flex h-10 items-center justify-center gap-2 rounded-lg border border-app-border px-4 text-sm text-default transition hover:bg-app-bg disabled:opacity-50"
        >
          <FiRefreshCw className={loading ? "animate-spin" : ""} size={15} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[750px] table-fixed border-collapse text-sm">
          <colgroup>
            <col className="w-[6%]" />
            <col className="w-[12%]" />
            <col className="w-[17%]" />
            <col className="w-[12%]" />
            <col className="w-[13%]" />
            <col className="w-[30%]" />
            <col className="w-[10%]" />
          </colgroup>

          <thead className="bg-primary text-white">
            <tr>
              <th className="rounded-tl-lg px-3 py-3 text-center font-medium">
                No
              </th>
              <th className="px-3 py-3 text-center font-medium">Gambar</th>
              <th className="px-3 py-3 text-center font-medium">Nama Bahan</th>
              <th className="px-3 py-3 text-center font-medium">Kuantitas</th>
              <th className="px-3 py-3 text-center font-medium">Status Stok</th>
              <th className="px-3 py-3 text-center font-medium">
                Peringatan Batch
              </th>
              <th className="rounded-tr-lg px-3 py-3 text-center font-medium">
                Aksi
              </th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="7" className="px-4 py-12 text-center text-default">
                  Memuat data persediaan...
                </td>
              </tr>
            ) : displayedInventory.length === 0 ? (
              <tr>
                <td colSpan="7" className="px-4 py-12 text-center text-default">
                  Bahan baku tidak ditemukan.
                </td>
              </tr>
            ) : (
              displayedInventory.map((material, index) => (
                <tr
                  key={material.id}
                  className="border-b border-app-border text-default transition hover:bg-primary-light/30"
                >
                  <td className="whitespace-nowrap px-3 py-3 text-center">
                    {(currentPage - 1) * rowsPerPage + index + 1}
                  </td>

                  <td className="px-3 py-3">
                    <div className="flex justify-center">
                      {material.image ? (
                        <img
                          src={material.image}
                          alt={material.name}
                          className="h-8 w-12 object-contain"
                        />
                      ) : (
                        <FiPackage className="text-gray-300" size={23} />
                      )}
                    </div>
                  </td>

                  <td className="px-3 py-3 text-center font-medium text-heading">
                    {material.name}
                  </td>

                  <td className="whitespace-nowrap px-3 py-3 text-center">
                    {material.quantity} {material.unit}
                  </td>

                  <td className="px-3 py-3 text-center">
                    <StatusBadge status={material.status} />
                  </td>

                  <td className="px-3 py-3 align-middle">
                    <div className="flex h-full items-center justify-center">
                      <BatchExpiryWarning
                        batches={material.batches || []}
                        unit={material.unit}
                      />
                    </div>
                  </td>

                  <td className="px-3 py-3">
                    <div className="flex justify-center">
                      <button
                        type="button"
                        onClick={() => handleSelectMaterial(material)}
                        aria-label={`Detail ${material.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary text-white transition hover:bg-primary-hover"
                      >
                        <FiAlertCircle size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-5 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-xs text-default">
          Menampilkan{" "}
          {filteredInventory.length === 0
            ? 0
            : (currentPage - 1) * rowsPerPage + 1}
          {" - "}
          {Math.min(currentPage * rowsPerPage, filteredInventory.length)}
          {" dari "}
          {filteredInventory.length} data
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={rowsPerPage}
            onChange={(event) => {
              setRowsPerPage(Number(event.target.value));
              setCurrentPage(1);
            }}
            className="h-9 rounded-md border border-app-border bg-app-card px-2 text-xs text-default outline-none focus:border-primary"
            aria-label="Jumlah baris"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={25}>25</option>
          </select>

          <button
            type="button"
            onClick={() => setCurrentPage(1)}
            disabled={currentPage === 1}
            className="rounded-md border border-app-border p-2 text-default transition hover:bg-primary-light hover:text-primary disabled:opacity-40"
            aria-label="Halaman pertama"
          >
            <FiChevronsLeft size={15} />
          </button>

          <button
            type="button"
            onClick={() => setCurrentPage((page) => page - 1)}
            disabled={currentPage === 1}
            className="rounded-md border border-app-border p-2 text-default transition hover:bg-primary-light hover:text-primary disabled:opacity-40"
            aria-label="Halaman sebelumnya"
          >
            <FiChevronLeft size={15} />
          </button>

          <span className="px-2 text-xs text-default">
            {currentPage} dari {totalPages}
          </span>

          <button
            type="button"
            onClick={() => setCurrentPage((page) => page + 1)}
            disabled={currentPage === totalPages}
            className="rounded-md border border-app-border p-2 text-default transition hover:bg-primary-light hover:text-primary disabled:opacity-40"
            aria-label="Halaman berikutnya"
          >
            <FiChevronRight size={15} />
          </button>

          <button
            type="button"
            onClick={() => setCurrentPage(totalPages)}
            disabled={currentPage === totalPages}
            className="rounded-md border border-app-border p-2 text-default transition hover:bg-primary-light hover:text-primary disabled:opacity-40"
            aria-label="Halaman terakhir"
          >
            <FiChevronsRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Persediaan;
