import { useEffect, useMemo, useState } from "react";
import {
  FiSearch,
  FiPlus,
  FiChevronLeft,
  FiChevronRight,
  FiChevronsLeft,
  FiChevronsRight,
  FiArrowLeft,
} from "react-icons/fi";

import ActionModal from "../../../components/modals/ActionsModal";
import api from "../../../services/api";

const getLocalDate = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const createEmptyForm = () => ({
  materialId: "",
  date: getLocalDate(),
  quantity: "",
  unit: "",
  supplier: "",
  expiryDate: "",
  notes: "",
});

function StokMasuk() {
  const [transactions, setTransactions] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [inventory, setInventory] = useState([]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(createEmptyForm);

  const [modal, setModal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const selectedMaterial = materials.find(
    (item) => String(item.id) === String(form.materialId),
  );

  const previousStock = Number(
    inventory.find((item) => String(item.id) === String(form.materialId))
      ?.quantity || 0,
  );

  const incomingQuantity = Number(form.quantity) || 0;
  const totalStock = previousStock + incomingQuantity;

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [transactionResponse, materialResponse, inventoryResponse] =
        await Promise.all([
          api.get("/stock-in"),
          api.get("/materials", {
            params: { status: "active" },
          }),
          api.get("/inventory"),
        ]);

      setTransactions(transactionResponse.data.data || []);

      setMaterials(materialResponse.data.data || []);

      setInventory(inventoryResponse.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Gagal mengambil data transaksi stok masuk.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredTransactions = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    return transactions.filter((item) =>
      [item.id, item.materialName, item.supplier, item.date]
        .join(" ")
        .toLowerCase()
        .includes(keyword),
    );
  }, [transactions, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTransactions.length / rowsPerPage),
  );

  const displayedTransactions = filteredTransactions.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage,
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "materialId"
        ? {
            unit:
              materials.find((item) => String(item.id) === value)?.unit || "",
          }
        : {}),
      ...(name === "date" && previous.expiryDate < value
        ? { expiryDate: "" }
        : {}),
    }));
  };

  const handleSearch = (event) => {
    setSearch(event.target.value);
    setCurrentPage(1);
  };

  const handleOpenForm = () => {
    setForm(createEmptyForm());
    setError("");
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setModal({
      type: "confirm",
      message: "Apakah Anda yakin ingin membatalkan tambah data stok ini?",
      onConfirm: () => {
        setModal(null);
        setShowForm(false);
        setForm(createEmptyForm());
      },
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      !form.materialId ||
      !form.date ||
      !form.quantity ||
      Number(form.quantity) <= 0 ||
      !form.unit ||
      !form.supplier.trim() ||
      !form.expiryDate
    ) {
      setModal({
        type: "error",
        message:
          "Stok masuk gagal ditambahkan! Periksa kembali data yang wajib diisi.",
      });
      return;
    }

    if (form.expiryDate < form.date) {
      setModal({
        type: "error",
        message:
          "Tanggal kedaluwarsa tidak boleh lebih awal dari tanggal masuk.",
      });
      return;
    }

    try {
      setSubmitting(true);

      const response = await api.post("/stock-in", {
        materialId: Number(form.materialId),
        date: form.date,
        quantity: Number(form.quantity),
        unit: form.unit,
        supplier: form.supplier.trim(),
        expiryDate: form.expiryDate,
        notes: form.notes.trim(),
      });

      await fetchData();

      setCurrentPage(1);
      setShowForm(false);
      setForm(createEmptyForm());

      setModal({
        type: "success",
        message: response.data.message || "Stok masuk berhasil ditambahkan!",
      });
    } catch (err) {
      setModal({
        type: "error",
        message:
          err.response?.data?.message ||
          "Stok masuk gagal ditambahkan. Silakan coba kembali.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (showForm) {
    return (
      <>
        <div className="min-h-full overflow-hidden rounded-xl border border-app-border bg-app-card shadow-sm">
          <div className="flex h-14 items-center gap-4 bg-primary px-5 text-white">
            <button
              type="button"
              onClick={handleCancelForm}
              aria-label="Kembali"
              className="rounded-lg p-1 transition hover:bg-white/15"
            >
              <FiArrowLeft size={22} />
            </button>

            <h1 className="text-base font-semibold">Tambah Stok Masuk</h1>
          </div>

          <form onSubmit={handleSubmit} className="p-5 md:p-8">
            <div className="rounded-xl border border-app-border bg-app-card p-5 shadow-sm md:p-8">
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-heading">
                    Nama Bahan Baku <span className="text-primary">*</span>
                  </label>

                  <select
                    name="materialId"
                    value={form.materialId}
                    onChange={handleFormChange}
                    className="w-full rounded-md border border-app-border bg-app-card px-3 py-2 text-sm text-default outline-none focus:border-primary focus:ring-2 focus:ring-primary-light"
                    required
                  >
                    <option value="">Pilih bahan baku...</option>
                    {materials.map((material) => (
                      <option key={material.id} value={material.id}>
                        {material.material_code || material.materialCode
                          ? `${material.material_code || material.materialCode} - `
                          : ""}
                        {material.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-heading">
                    Tanggal Masuk <span className="text-primary">*</span>
                  </label>

                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleFormChange}
                    max={getLocalDate()}
                    className="w-full rounded-md border border-app-border bg-app-card px-3 py-2 text-sm text-default outline-none focus:border-primary focus:ring-2 focus:ring-primary-light"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-heading">
                      Jumlah Masuk <span className="text-primary">*</span>
                    </label>

                    <input
                      type="number"
                      name="quantity"
                      min="0.01"
                      step="0.01"
                      value={form.quantity}
                      onChange={handleFormChange}
                      placeholder="Masukkan jumlah masuk..."
                      className="w-full rounded-md border border-app-border bg-app-card px-3 py-2 text-sm text-default outline-none placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary-light"
                      required
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-heading">
                      Satuan
                    </label>

                    <input
                      type="text"
                      value={form.unit}
                      readOnly
                      placeholder="Otomatis dari bahan baku"
                      className="w-full rounded-md border border-app-border bg-app-bg px-3 py-2 text-sm text-default outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-heading">
                    Nama Pemasok <span className="text-primary">*</span>
                  </label>

                  <input
                    type="text"
                    name="supplier"
                    value={form.supplier}
                    onChange={handleFormChange}
                    maxLength={150}
                    placeholder="Masukkan nama pemasok..."
                    className="w-full rounded-md border border-app-border bg-app-card px-3 py-2 text-sm text-default outline-none placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary-light"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-heading">
                    Tanggal Kedaluwarsa <span className="text-primary">*</span>
                  </label>

                  <input
                    type="date"
                    name="expiryDate"
                    value={form.expiryDate}
                    onChange={handleFormChange}
                    min={form.date}
                    className="w-full rounded-md border border-app-border bg-app-card px-3 py-2 text-sm text-default outline-none focus:border-primary focus:ring-2 focus:ring-primary-light"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-heading">
                    Catatan
                  </label>

                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleFormChange}
                    rows={3}
                    placeholder="Tambahkan catatan jika diperlukan..."
                    className="w-full resize-y rounded-md border border-app-border bg-app-card px-3 py-2 text-sm text-default outline-none placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary-light"
                  />
                </div>

                <div className="rounded-md border border-app-border bg-app-bg p-4">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-xs font-semibold uppercase tracking-wide text-heading">
                      Stok Setelah Transaksi
                    </h2>

                    <span className="rounded-full bg-primary-light px-2.5 py-1 text-[10px] font-medium text-primary">
                      Kalkulasi Otomatis
                    </span>
                  </div>

                  <p className="mb-4 text-xs text-default">
                    Stok sebelumnya ({previousStock} {form.unit || "satuan"})
                    {" + "}
                    Masuk ({incomingQuantity} {form.unit || "satuan"})
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-default">
                      Total Stok Baru:
                    </span>

                    <span className="text-base font-bold text-heading">
                      {totalStock} {form.unit}
                    </span>
                  </div>

                  {!selectedMaterial && (
                    <p className="mt-2 text-xs text-default">
                      Pilih bahan baku untuk melihat stok sebelumnya.
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleCancelForm}
                disabled={submitting}
                className="rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover disabled:opacity-50"
              >
                Batal
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="rounded-lg bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting ? "Menyimpan..." : "Tambah"}
              </button>
            </div>
          </form>
        </div>

        {modal && (
          <ActionModal
            isOpen={true}
            type={modal.type}
            message={modal.message}
            showCancel={modal.type === "confirm"}
            confirmText={modal.type === "confirm" ? "Iya" : undefined}
            cancelText="Tidak"
            onCancel={() => setModal(null)}
            onConfirm={() => {
              if (modal.type === "confirm") {
                modal.onConfirm?.();
              } else {
                setModal(null);
              }
            }}
          />
        )}
      </>
    );
  }

  return (
    <>
      <div className="rounded-xl border border-app-border bg-app-card p-4 shadow-sm md:p-6">
        <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative w-full sm:w-[260px]">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-default" />

              <input
                type="text"
                value={search}
                onChange={handleSearch}
                placeholder="Tulis Bahan..."
                className="w-full rounded-lg border border-app-border bg-app-card py-2 pl-10 pr-3 text-sm text-default outline-none placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary-light"
              />
            </div>

            <button
              type="button"
              onClick={() => setCurrentPage(1)}
              className="rounded-lg bg-primary px-7 py-2 text-sm font-medium text-white transition hover:bg-primary-hover"
            >
              Cari
            </button>
          </div>

          <button
            type="button"
            onClick={handleOpenForm}
            className="flex items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800"
          >
            <FiPlus size={17} />
            Tambah Stok Masuk
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="w-full overflow-x-auto rounded-lg border border-app-border">
          <table className="w-full min-w-[850px] table-fixed border-collapse text-center text-sm">
            <colgroup>
              <col className="w-[8%]" />
              <col className="w-[14%]" />
              <col className="w-[15%]" />
              <col className="w-[13%]" />
              <col className="w-[18%]" />
              <col className="w-[14%]" />
              <col className="w-[18%]" />
            </colgroup>

            <thead>
              <tr className="bg-primary text-white">
                {[
                  "No",
                  "ID Transaksi",
                  "Tanggal",
                  "Waktu",
                  "Nama Bahan",
                  "Jumlah",
                  "Pemasok",
                ].map((heading) => (
                  <th key={heading} className="px-3 py-3 font-semibold">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan="7"
                    className="px-4 py-12 text-center text-default"
                  >
                    Memuat data transaksi...
                  </td>
                </tr>
              ) : displayedTransactions.length > 0 ? (
                displayedTransactions.map((item, index) => (
                  <tr
                    key={item.transactionId || item.id}
                    className="border-b border-app-border text-default transition hover:bg-primary-light/30"
                  >
                    <td className="px-3 py-4">
                      {(currentPage - 1) * rowsPerPage + index + 1}
                    </td>

                    <td className="px-3 py-4">{item.id}</td>
                    <td className="px-3 py-4">{item.date}</td>
                    <td className="px-3 py-4">{item.time}</td>

                    <td className="px-3 py-4 font-medium text-heading">
                      {item.materialName}
                    </td>

                    <td className="px-3 py-4">
                      {item.quantity} {item.unit}
                    </td>

                    <td className="px-3 py-4">{item.supplier}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="px-4 py-12 text-center text-default"
                  >
                    Tidak ada data transaksi stok masuk.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2 text-sm text-default">
            <span>Baris per halaman</span>

            <select
              value={rowsPerPage}
              onChange={(event) => {
                setRowsPerPage(Number(event.target.value));
                setCurrentPage(1);
              }}
              className="rounded-md border border-app-border bg-app-card px-2 py-1.5 text-default outline-none focus:border-primary"
            >
              {[5, 10, 25, 50].map((number) => (
                <option key={number} value={number}>
                  {number}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-default">
            <span className="mr-2">
              {filteredTransactions.length === 0
                ? "0 data"
                : `${(currentPage - 1) * rowsPerPage + 1}–${Math.min(
                    currentPage * rowsPerPage,
                    filteredTransactions.length,
                  )} dari ${filteredTransactions.length}`}
            </span>

            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(1)}
              className="rounded p-1.5 transition hover:bg-primary-light hover:text-primary disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Halaman pertama"
            >
              <FiChevronsLeft size={18} />
            </button>

            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
              className="rounded p-1.5 transition hover:bg-primary-light hover:text-primary disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Halaman sebelumnya"
            >
              <FiChevronLeft size={18} />
            </button>

            <span className="min-w-16 text-center">
              {currentPage} / {totalPages}
            </span>

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
              className="rounded p-1.5 transition hover:bg-primary-light hover:text-primary disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Halaman berikutnya"
            >
              <FiChevronRight size={18} />
            </button>

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(totalPages)}
              className="rounded p-1.5 transition hover:bg-primary-light hover:text-primary disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Halaman terakhir"
            >
              <FiChevronsRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {modal && (
        <ActionModal
          isOpen={true}
          type={modal.type}
          message={modal.message}
          showCancel={modal.type === "confirm"}
          confirmText={modal.type === "confirm" ? "Iya" : undefined}
          cancelText="Tidak"
          onCancel={() => setModal(null)}
          onConfirm={() => {
            if (modal.type === "confirm") {
              modal.onConfirm?.();
            } else {
              setModal(null);
            }
          }}
        />
      )}
    </>
  );
}

export default StokMasuk;
