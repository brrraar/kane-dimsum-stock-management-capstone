import { useMemo, useState } from "react";
import {
  FiSearch,
  FiAlertCircle,
  FiChevronLeft,
  FiChevronRight,
  FiChevronsLeft,
  FiChevronsRight,
  FiPackage,
} from "react-icons/fi";

const initialInventory = [
  {
    id: 1,
    code: "BB001",
    name: "Ayam Giling",
    quantity: 100,
    unit: "kg",
    minimumStock: 5,
    status: "Tersedia",
    image: "",
    expiry: [
      {
        id: 1,
        stockIn: "1 Desember 2026",
        quantity: 5,
        expiryDate: "10 Desember 2026",
        status: "Kedaluwarsa",
      },
      {
        id: 2,
        stockIn: "2 Desember 2026",
        quantity: 5,
        expiryDate: "10 Desember 2026",
        status: "Aman",
      },
    ],
  },
  {
    id: 2,
    code: "BB001",
    name: "Ayam Giling",
    quantity: 100,
    unit: "kg",
    minimumStock: 5,
    status: "Tersedia",
    image: "",
    expiry: [],
  },
  {
    id: 3,
    code: "BB001",
    name: "Kulit Dimsum",
    quantity: 100,
    unit: "kg",
    minimumStock: 5,
    status: "Tersedia",
    image: "",
    expiry: [],
  },
  {
    id: 4,
    code: "BB001",
    name: "Ayam Giling",
    quantity: 100,
    unit: "kg",
    minimumStock: 5,
    status: "Menipis",
    image: "",
    expiry: [],
  },
  {
    id: 5,
    code: "BB001",
    name: "putih telur",
    quantity: 100,
    unit: "kg",
    minimumStock: 5,
    status: "Habis",
    image: "",
    expiry: [],
  },
  {
    id: 6,
    code: "BB001",
    name: "Ayam Giling",
    quantity: 100,
    unit: "kg",
    minimumStock: 5,
    status: "Tersedia",
    image: "",
    expiry: [],
  },
  {
    id: 7,
    code: "BB001",
    name: "Ayam Giling",
    quantity: 100,
    unit: "kg",
    minimumStock: 5,
    status: "Tersedia",
    image: "",
    expiry: [],
  },
  {
    id: 8,
    code: "BB001",
    name: "Ayam Giling",
    quantity: 100,
    unit: "kg",
    minimumStock: 5,
    status: "Tersedia",
    image: "",
    expiry: [],
  },
];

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

function InventoryDetail({ material, onBack }) {
  return (
    <section className="mx-auto max-w-[850px] overflow-hidden rounded-xl bg-white shadow-sm">
      <div className="flex h-14 items-center gap-3 bg-[#a00000] px-5 text-white">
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
          <div className="flex h-32 items-center justify-center overflow-hidden rounded-xl border border-gray-300 bg-white">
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
              <label className="mb-1 block text-xs text-gray-600">
                Nama Bahan
              </label>
              <div className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm">
                {material.name}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs text-gray-600">Kode</label>
              <div className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm">
                {material.code}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs text-gray-600">
              Stok Saat Ini
            </label>
            <div className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm">
              {material.quantity} {material.unit}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs text-gray-600">
              Stok Minimum
            </label>
            <div className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm">
              {material.minimumStock} {material.unit}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs text-gray-600">
              Status Stok
            </label>
            <div className="flex min-h-[42px] items-center rounded-lg border border-gray-300 px-3">
              <StatusBadge status={material.status} />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs text-gray-600">Satuan</label>
            <div className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm">
              {material.unit}
            </div>
          </div>
        </div>

        <div className="border-t border-[#a00000] pt-4">
          <h2 className="mb-3 text-sm font-semibold text-red-600">
            Informasi Kedaluwarsa
          </h2>

          {material.expiry.length === 0 ? (
            <div className="rounded-lg bg-gray-50 p-5 text-center text-sm text-gray-500">
              Belum ada informasi kedaluwarsa.
            </div>
          ) : (
            <div className="space-y-3">
              {material.expiry.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-3 rounded-lg bg-[#f5ebeb] p-4 sm:flex-row sm:items-center"
                >
                  <div className="space-y-2 text-xs text-gray-800">
                    <p className="font-semibold">* Stok Masuk {item.stockIn}</p>

                    <p>
                      Jumlah: {item.quantity} {material.unit}
                    </p>

                    <p>Kedaluwarsa: {item.expiryDate}</p>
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
  const [inventory] = useState(initialInventory);
  const [search, setSearch] = useState("");
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const filteredInventory = useMemo(() => {
    return inventory.filter((material) =>
      `${material.code} ${material.name} ${material.status}`
        .toLowerCase()
        .includes(search.toLowerCase()),
    );
  }, [inventory, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredInventory.length / rowsPerPage),
  );

  const displayedInventory = filteredInventory.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage,
  );

  if (selectedMaterial) {
    return (
      <InventoryDetail
        material={selectedMaterial}
        onBack={() => setSelectedMaterial(null)}
      />
    );
  }

  return (
    <section className="rounded-xl bg-white p-4 shadow-sm md:p-6">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full sm:max-w-[420px]">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />

          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setCurrentPage(1);
            }}
            placeholder="Tulis Bahan..."
            className="h-10 w-full rounded-lg border border-gray-300 pl-10 pr-4 text-sm outline-none transition focus:border-[#a00000] focus:ring-2 focus:ring-red-100"
          />
        </div>

        <button
          type="button"
          className="h-10 rounded-lg bg-[#a00000] px-8 text-sm font-medium text-white transition hover:bg-red-900"
        >
          Cari
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] table-fixed border-collapse text-sm">
          <colgroup>
            <col className="w-[8%]" />
            <col className="w-[16%]" />
            <col className="w-[22%]" />
            <col className="w-[18%]" />
            <col className="w-[20%]" />
            <col className="w-[16%]" />
          </colgroup>

          <thead className="bg-[#a00000] text-white">
            <tr>
              <th className="rounded-tl-lg px-3 py-3 text-center font-medium">
                No
              </th>
              <th className="px-3 py-3 text-center font-medium">Gambar</th>
              <th className="px-3 py-3 text-center font-medium">Nama Bahan</th>
              <th className="px-3 py-3 text-center font-medium">Kuantitas</th>
              <th className="px-3 py-3 text-center font-medium">Status Stok</th>
              <th className="rounded-tr-lg px-3 py-3 text-center font-medium">
                Aksi
              </th>
            </tr>
          </thead>

          <tbody>
            {displayedInventory.length === 0 ? (
              <tr>
                <td
                  colSpan="6"
                  className="px-4 py-12 text-center text-gray-500"
                >
                  Bahan baku tidak ditemukan.
                </td>
              </tr>
            ) : (
              displayedInventory.map((material, index) => (
                <tr
                  key={material.id}
                  className="border-b border-[#a00000] transition hover:bg-red-50/40"
                >
                  <td className="px-3 py-3 text-center whitespace-nowrap">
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

                  <td className="px-3 py-3 text-center font-medium text-gray-800">
                    {material.name}
                  </td>

                  <td className="px-3 py-3 text-center whitespace-nowrap">
                    {material.quantity} {material.unit}
                  </td>

                  <td className="px-3 py-3 text-center">
                    <StatusBadge status={material.status} />
                  </td>

                  <td className="px-3 py-3">
                    <div className="flex justify-center">
                      <button
                        type="button"
                        onClick={() => setSelectedMaterial(material)}
                        aria-label={`Detail ${material.name}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-sm bg-[#a00000] text-white transition hover:bg-red-900"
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
        <p className="text-xs text-gray-500">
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
            className="h-9 rounded-md border border-gray-300 bg-white px-2 text-xs outline-none"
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
            className="rounded-md border border-gray-300 p-2 disabled:opacity-40"
            aria-label="Halaman pertama"
          >
            <FiChevronsLeft size={15} />
          </button>

          <button
            type="button"
            onClick={() => setCurrentPage((page) => page - 1)}
            disabled={currentPage === 1}
            className="rounded-md border border-gray-300 p-2 disabled:opacity-40"
            aria-label="Halaman sebelumnya"
          >
            <FiChevronLeft size={15} />
          </button>

          <span className="px-2 text-xs text-gray-600">
            {currentPage} dari {totalPages}
          </span>

          <button
            type="button"
            onClick={() => setCurrentPage((page) => page + 1)}
            disabled={currentPage === totalPages}
            className="rounded-md border border-gray-300 p-2 disabled:opacity-40"
            aria-label="Halaman berikutnya"
          >
            <FiChevronRight size={15} />
          </button>

          <button
            type="button"
            onClick={() => setCurrentPage(totalPages)}
            disabled={currentPage === totalPages}
            className="rounded-md border border-gray-300 p-2 disabled:opacity-40"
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
