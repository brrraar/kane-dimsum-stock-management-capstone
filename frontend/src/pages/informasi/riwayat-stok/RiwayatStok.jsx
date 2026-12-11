import { useEffect, useMemo, useState } from "react";
import {
  FiSearch,
  FiEye,
  FiChevronLeft,
  FiChevronRight,
  FiRefreshCw,
} from "react-icons/fi";
import api from "../../../services/api";
import PenyesuaianRiwayat from "./PenyesuaianRiwayat";

const formatDate = (value) => {
  if (!value) return "-";

  const [year, month, day] = String(value).slice(0, 10).split("-");

  if (!year || !month || !day) return "-";

  return new Date(
    Number(year),
    Number(month) - 1,
    Number(day),
  ).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

function TypeBadge({ type }) {
  const styles = {
    Masuk: "border-green-300 bg-green-100 text-green-700",
    Keluar: "border-red-300 bg-red-100 text-red-700",
    Penyesuaian: "border-amber-300 bg-amber-100 text-amber-700",
  };

  return (
    <span
      className={`inline-flex min-w-[80px] justify-center rounded-md border px-2.5 py-1 text-xs font-semibold ${
        styles[type] || "border-app-border bg-app-bg text-default"
      }`}
    >
      {type}
    </span>
  );
}

export default function RiwayatStok() {
  const [history, setHistory] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchHistory = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/stock-history", {
        params: {
          search,
          type,
          startDate,
          endDate,
        },
      });

      setHistory(response.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Gagal mengambil data riwayat stok.",
      );
      setHistory([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [search, type, startDate, endDate]);

  const totalPages = Math.max(1, Math.ceil(history.length / rowsPerPage));

  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedHistory = useMemo(() => {
    const start = (safeCurrentPage - 1) * rowsPerPage;
    return history.slice(start, start + rowsPerPage);
  }, [history, safeCurrentPage, rowsPerPage]);

  const handleSearch = () => {
    setCurrentPage(1);
    setSearch(searchInput.trim());
  };

  const handleReset = () => {
    setSearchInput("");
    setSearch("");
    setType("");
    setStartDate("");
    setEndDate("");
    setCurrentPage(1);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [search, type, startDate, endDate]);

  if (selectedTransaction) {
    return (
      <PenyesuaianRiwayat
        transaction={selectedTransaction}
        onBack={() => setSelectedTransaction(null)}
      />
    );
  }

  return (
    <div className="space-y-4 font-sans">
      <section className="rounded-xl border border-app-border bg-app-card p-4 shadow-sm">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="flex w-full max-w-[350px] items-center gap-2 rounded-lg border border-app-border bg-app-card px-3">
              <FiSearch size={18} className="shrink-0 text-default" />
              <input
                type="text"
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") handleSearch();
                }}
                placeholder="Cari ID atau nama bahan..."
                className="w-full min-w-0 bg-transparent py-2.5 text-sm text-heading outline-none placeholder:text-default/70"
              />
            </div>

            <button
              type="button"
              onClick={handleSearch}
              className="rounded-lg bg-primary px-7 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
            >
              Cari
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-app-border px-4 py-2.5 text-sm font-medium text-default transition hover:bg-app-bg"
            >
              <FiRefreshCw size={15} />
              Reset
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <label className="space-y-1">
              <span className="text-xs font-medium text-default">
                Jenis Transaksi
              </span>
              <select
                value={type}
                onChange={(event) => setType(event.target.value)}
                className="w-full rounded-lg border border-app-border bg-app-card px-3 py-2.5 text-sm text-heading outline-none focus:border-primary"
              >
                <option value="">Semua Transaksi</option>
                <option value="STOCK_IN">Stok Masuk</option>
                <option value="STOCK_OUT">Stok Keluar</option>
                <option value="ADJUSTMENT">Penyesuaian</option>
              </select>
            </label>

            <label className="space-y-1">
              <span className="text-xs font-medium text-default">
                Tanggal Awal
              </span>
              <input
                type="date"
                value={startDate}
                max={endDate || undefined}
                onChange={(event) => setStartDate(event.target.value)}
                className="w-full rounded-lg border border-app-border bg-app-card px-3 py-2.5 text-sm text-heading outline-none focus:border-primary"
              />
            </label>

            <label className="space-y-1">
              <span className="text-xs font-medium text-default">
                Tanggal Akhir
              </span>
              <input
                type="date"
                value={endDate}
                min={startDate || undefined}
                onChange={(event) => setEndDate(event.target.value)}
                className="w-full rounded-lg border border-app-border bg-app-card px-3 py-2.5 text-sm text-heading outline-none focus:border-primary"
              />
            </label>
          </div>
        </div>
      </section>

      <section className="overflow-hidden rounded-xl border border-app-border bg-app-card shadow-sm">
        <div className="overflow-x-auto p-1">
          <table className="w-full min-w-[950px] border-collapse text-center">
            <thead>
              <tr className="bg-primary text-white">
                <th className="w-[6%] rounded-tl-lg px-3 py-3 text-xs font-semibold">
                  No
                </th>
                <th className="w-[14%] px-3 py-3 text-xs font-semibold">
                  ID Transaksi
                </th>
                <th className="w-[15%] px-3 py-3 text-xs font-semibold">
                  Tanggal
                </th>
                <th className="w-[12%] px-3 py-3 text-xs font-semibold">
                  Waktu
                </th>
                <th className="w-[18%] px-3 py-3 text-xs font-semibold">
                  Nama Bahan
                </th>
                <th className="w-[12%] px-3 py-3 text-xs font-semibold">
                  Jumlah
                </th>
                <th className="w-[13%] px-3 py-3 text-xs font-semibold">
                  Jenis
                </th>
                <th className="w-[10%] rounded-tr-lg px-3 py-3 text-xs font-semibold">
                  Aksi
                </th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-12 text-center text-sm text-default"
                  >
                    Memuat riwayat stok...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center">
                    <p className="text-sm text-red-600">{error}</p>
                    <button
                      type="button"
                      onClick={fetchHistory}
                      className="mt-3 rounded-lg bg-primary px-4 py-2 text-xs font-medium text-white hover:bg-primary-hover"
                    >
                      Coba Lagi
                    </button>
                  </td>
                </tr>
              ) : paginatedHistory.length > 0 ? (
                paginatedHistory.map((item, index) => (
                  <tr
                    key={`${item.transactionId}-${item.materialId}-${index}`}
                    className="border-b border-primary/60 transition hover:bg-primary-light/30"
                  >
                    <td className="px-3 py-3 text-sm text-heading">
                      {(safeCurrentPage - 1) * rowsPerPage + index + 1}
                    </td>
                    <td className="px-3 py-3 text-sm font-medium text-heading">
                      {item.id}
                    </td>
                    <td className="px-3 py-3 text-sm text-heading">
                      {formatDate(item.date)}
                    </td>
                    <td className="px-3 py-3 text-sm text-heading">
                      {item.time}
                    </td>
                    <td className="px-3 py-3 text-sm text-heading">
                      <div>{item.materialName}</div>
                      <div className="text-xs text-default">
                        {item.materialCode}
                      </div>
                    </td>
                    <td className="px-3 py-3 text-sm text-heading">
                      {item.quantity} {item.unit}
                    </td>
                    <td className="px-3 py-3">
                      <TypeBadge type={item.type} />
                    </td>
                    <td className="px-3 py-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedTransaction(item)}
                        aria-label={`Lihat transaksi ${item.id}`}
                        className="inline-flex items-center justify-center rounded-md bg-primary p-2 text-white transition hover:bg-primary-hover active:scale-95"
                      >
                        <FiEye size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={8}
                    className="border-b border-primary/60 px-4 py-12 text-center text-sm text-default"
                  >
                    Data riwayat stok tidak ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-4 px-4 py-3">
          <span className="text-xs text-default">
            {history.length} transaksi ditemukan
          </span>

          <div className="flex items-center gap-3 text-default">
            <button
              type="button"
              disabled={safeCurrentPage === 1 || loading}
              onClick={() => setCurrentPage(1)}
              className="text-sm font-bold disabled:opacity-30"
              aria-label="Halaman pertama"
            >
              «
            </button>

            <button
              type="button"
              disabled={safeCurrentPage === 1 || loading}
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              className="disabled:opacity-30"
              aria-label="Halaman sebelumnya"
            >
              <FiChevronLeft size={17} />
            </button>

            <span className="whitespace-nowrap text-xs font-semibold text-heading">
              {history.length
                ? `${(safeCurrentPage - 1) * rowsPerPage + 1} - ${Math.min(
                    safeCurrentPage * rowsPerPage,
                    history.length,
                  )} dari ${history.length}`
                : "0 dari 0"}
            </span>

            <button
              type="button"
              disabled={safeCurrentPage === totalPages || loading}
              onClick={() =>
                setCurrentPage((page) => Math.min(totalPages, page + 1))
              }
              className="disabled:opacity-30"
              aria-label="Halaman berikutnya"
            >
              <FiChevronRight size={17} />
            </button>

            <button
              type="button"
              disabled={safeCurrentPage === totalPages || loading}
              onClick={() => setCurrentPage(totalPages)}
              className="text-sm font-bold disabled:opacity-30"
              aria-label="Halaman terakhir"
            >
              »
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
