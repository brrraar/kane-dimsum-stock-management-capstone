import { useMemo, useState } from "react";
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

const initialTransactions = [
  {
    id: "IN001",
    date: "2026-11-30",
    time: "13:52:32",
    materialName: "Ayam Giling",
    quantity: 10,
    unit: "kg",
    supplier: "Ayam Abadi",
    expiryDate: "2026-12-30",
  },
];

const initialStock = {
  "Ayam Giling": 10,
  "Kulit Dimsum": 0,
};

const emptyForm = {
  materialName: "",
  date: new Date().toISOString().slice(0, 10),
  quantity: "",
  unit: "",
  supplier: "",
  expiryDate: "",
};

function getCurrentTime() {
  return new Date().toLocaleTimeString("id-ID", {
    hour12: false,
  });
}

function StokMasuk() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [stock, setStock] = useState(initialStock);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const [modal, setModal] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const keyword = search.toLowerCase();

      return (
        item.id.toLowerCase().includes(keyword) ||
        item.materialName.toLowerCase().includes(keyword) ||
        item.supplier.toLowerCase().includes(keyword) ||
        item.date.includes(keyword)
      );
    });
  }, [transactions, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTransactions.length / rowsPerPage),
  );

  const displayedTransactions = filteredTransactions.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage,
  );

  const previousStock = stock[form.materialName] || 0;
  const incomingQuantity = Number(form.quantity) || 0;
  const totalStock = previousStock + incomingQuantity;

  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSearch = (event) => {
    setSearch(event.target.value);
    setCurrentPage(1);
  };

  const handleOpenForm = () => {
    setForm(emptyForm);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setModal({
      type: "confirm",
      message: "Apakah anda yakin ingin membatalkan tambah data stok ini?",
      onConfirm: () => {
        setModal(null);
        setShowForm(false);
        setForm(emptyForm);
      },
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !form.materialName.trim() ||
      !form.date ||
      !form.quantity ||
      Number(form.quantity) <= 0 ||
      !form.unit.trim() ||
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

    const newTransaction = {
      id: `IN${String(transactions.length + 1).padStart(3, "0")}`,
      date: form.date,
      time: getCurrentTime(),
      materialName: form.materialName.trim(),
      quantity: Number(form.quantity),
      unit: form.unit,
      supplier: form.supplier.trim(),
      expiryDate: form.expiryDate,
    };

    setTransactions((previous) => [...previous, newTransaction]);

    setStock((previous) => ({
      ...previous,
      [form.materialName]:
        (previous[form.materialName] || 0) + Number(form.quantity),
    }));

    setCurrentPage(1);
    setShowForm(false);
    setForm(emptyForm);

    setModal({
      type: "success",
      message: "Stok masuk berhasil ditambahkan!",
    });
  };

  if (showForm) {
    return (
      <>
        <div className="min-h-full overflow-hidden rounded-xl bg-white shadow-sm">
          <div className="flex h-14 items-center gap-4 bg-[#a00000] px-5 text-white">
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
            <div className="rounded-xl border border-gray-300 p-5 shadow-sm md:p-8">
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-800">
                    Nama Bahan Baku <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    name="materialName"
                    value={form.materialName}
                    onChange={handleFormChange}
                    placeholder="Masukkan nama bahan baku..."
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-[#a00000] focus:ring-2 focus:ring-red-100"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-800">
                    Tanggal Masuk <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleFormChange}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#a00000] focus:ring-2 focus:ring-red-100"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-800">
                      Jumlah Masuk <span className="text-red-600">*</span>
                    </label>

                    <input
                      type="number"
                      name="quantity"
                      min="1"
                      step="1"
                      value={form.quantity}
                      onChange={handleFormChange}
                      placeholder="Masukkan jumlah masuk..."
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-[#a00000] focus:ring-2 focus:ring-red-100"
                      required
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-800">
                      Satuan <span className="text-red-600">*</span>
                    </label>

                    <select
                      name="unit"
                      value={form.unit}
                      onChange={handleFormChange}
                      className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-[#a00000] focus:ring-2 focus:ring-red-100"
                      required
                    >
                      <option value="">Pilih satuan...</option>
                      {["kg", "gram", "liter", "ml", "pcs", "pack"].map(
                        (unit) => (
                          <option key={unit} value={unit}>
                            {unit}
                          </option>
                        ),
                      )}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-800">
                    Nama Pemasok <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    name="supplier"
                    value={form.supplier}
                    onChange={handleFormChange}
                    placeholder="Masukkan nama pemasok..."
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#a00000] focus:ring-2 focus:ring-red-100"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-800">
                    Tanggal Kedaluwarsa <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="date"
                    name="expiryDate"
                    value={form.expiryDate}
                    onChange={handleFormChange}
                    min={form.date}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#a00000] focus:ring-2 focus:ring-red-100"
                    required
                  />
                </div>

                <div className="rounded-md border border-gray-300 p-4">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-xs font-semibold uppercase tracking-wide text-gray-700">
                      Stok Setelah Transaksi
                    </h2>
                    <span className="rounded-full bg-red-100 px-2.5 py-1 text-[10px] font-medium text-[#a00000]">
                      Kalkulasi Otomatis
                    </span>
                  </div>

                  <p className="mb-4 text-xs text-gray-500">
                    Stok sebelumnya ({previousStock} {form.unit || "satuan"})
                    {" + "}
                    Masuk ({incomingQuantity} {form.unit || "satuan"})
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-gray-600">
                      Total Stok Baru:
                    </span>
                    <span className="text-base font-bold text-gray-900">
                      {totalStock} {form.unit}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleCancelForm}
                className="rounded-lg bg-[#a00000] px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-800"
              >
                Batal
              </button>

              <button
                type="submit"
                className="rounded-lg bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
              >
                Tambah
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
      <div className="rounded-xl bg-white p-4 shadow-sm md:p-6">
        <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative w-full sm:w-[260px]">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                value={search}
                onChange={handleSearch}
                placeholder="Tulis Bahan..."
                className="w-full rounded-lg border border-gray-300 py-2 pl-10 pr-3 text-sm outline-none focus:border-[#a00000] focus:ring-2 focus:ring-red-100"
              />
            </div>

            <button
              type="button"
              onClick={() => setCurrentPage(1)}
              className="rounded-lg bg-[#a00000] px-7 py-2 text-sm font-medium text-white transition hover:bg-red-800"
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

        <div className="w-full overflow-x-auto rounded-lg border border-gray-200">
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
              <tr className="bg-[#a00000] text-white">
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
              {displayedTransactions.length > 0 ? (
                displayedTransactions.map((item, index) => (
                  <tr
                    key={item.id}
                    className="border-b border-[#a00000]/70 text-gray-800 transition hover:bg-red-50/50"
                  >
                    <td className="px-3 py-4">
                      {(currentPage - 1) * rowsPerPage + index + 1}
                    </td>
                    <td className="px-3 py-4">{item.id}</td>
                    <td className="px-3 py-4">{item.date}</td>
                    <td className="px-3 py-4">{item.time}</td>
                    <td className="px-3 py-4">{item.materialName}</td>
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
                    className="px-4 py-12 text-center text-gray-500"
                  >
                    Tidak ada data transaksi stok masuk.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>Baris per halaman</span>
            <select
              value={rowsPerPage}
              onChange={(event) => {
                setRowsPerPage(Number(event.target.value));
                setCurrentPage(1);
              }}
              className="rounded-md border border-gray-300 bg-white px-2 py-1.5 outline-none focus:border-[#a00000]"
            >
              {[5, 10, 25, 50].map((number) => (
                <option key={number} value={number}>
                  {number}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-gray-600">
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
              className="rounded p-1.5 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Halaman pertama"
            >
              <FiChevronsLeft size={18} />
            </button>

            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
              className="rounded p-1.5 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30"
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
              className="rounded p-1.5 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Halaman berikutnya"
            >
              <FiChevronRight size={18} />
            </button>

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(totalPages)}
              className="rounded p-1.5 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30"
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
