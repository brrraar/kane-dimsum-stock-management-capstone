import { useMemo, useState } from "react";
import ActionModal from "../../components/modals/ActionsModal";

const initialMaterials = [
  {
    id: 1,
    code: "BB001",
    name: "Ayam Giling",
    category: "Daging",
    unit: "kg",
    minimumStock: 5,
    image: "",
  },
];

const categories = ["Daging", "Sayuran", "Bumbu", "Tepung", "Lainnya"];
const units = ["kg", "gram", "liter", "ml", "pcs", "pack"];

function MasterData({ onDeletedPageChange }) {
  const [materials, setMaterials] = useState(initialMaterials);
  const [deletedMaterials, setDeletedMaterials] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [showDeleted, setShowDeleted] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [modal, setModal] = useState({
    isOpen: false,
    type: "info",
    title: "",
    message: "",
    onConfirm: null,
    showCancel: false,
  });

  const [formData, setFormData] = useState({
    name: "",
    category: "Daging",
    unit: "kg",
    minimumStock: "",
    image: "",
  });

  const closeModal = () => {
    setModal((previous) => ({
      ...previous,
      isOpen: false,
      onConfirm: null,
    }));
  };

  const showActionModal = ({
    type,
    title,
    message,
    onConfirm,
    showCancel = false,
    confirmText,
  }) => {
    setModal({
      isOpen: true,
      type,
      title,
      message,
      onConfirm,
      showCancel,
      confirmText,
    });
  };

  const filteredMaterials = useMemo(() => {
    return materials.filter((material) =>
      `${material.code} ${material.name} ${material.category}`
        .toLowerCase()
        .includes(search.toLowerCase()),
    );
  }, [materials, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredMaterials.length / rowsPerPage),
  );

  const displayedMaterials = filteredMaterials.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage,
  );

  const resetForm = () => {
    setFormData({
      name: "",
      category: "Daging",
      unit: "kg",
      minimumStock: "",
      image: "",
    });

    setEditingId(null);
  };

  const openAddForm = () => {
    resetForm();
    setShowForm(true);
    setShowDeleted(false);
  };

  const openEditForm = (material) => {
    setFormData({
      name: material.name,
      category: material.category,
      unit: material.unit,
      minimumStock: String(material.minimumStock),
      image: material.image,
    });

    setEditingId(material.id);
    setShowForm(true);
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setFormData((previous) => ({
      ...previous,
      image: URL.createObjectURL(file),
    }));
  };

 const handleSubmit = (event) => {
   event.preventDefault();

   if (!formData.name.trim() || formData.minimumStock === "") {
     showActionModal({
       type: "error",
       title: "Data Belum Lengkap",
       message: "Nama bahan dan stok minimum wajib diisi.",
     });
     return;
   }

   if (
     !Number.isFinite(Number(formData.minimumStock)) ||
     Number(formData.minimumStock) < 0
   ) {
     showActionModal({
       type: "error",
       title: "Stok Tidak Valid",
       message: "Stok minimum harus berupa angka nol atau lebih.",
     });
     return;
   }

   const materialName = formData.name.trim();

   if (editingId) {
     setMaterials((previous) =>
       previous.map((material) =>
         material.id === editingId
           ? {
               ...material,
               ...formData,
               name: materialName,
               minimumStock: Number(formData.minimumStock),
             }
           : material,
       ),
     );

     resetForm();
     setShowForm(false);

     showActionModal({
       type: "success",
       title: "Berhasil Diperbarui!",
       message: `Data bahan baku ${materialName} berhasil diperbarui.`,
     });
   } else {
     const nextId =
       Math.max(0, ...materials.map((material) => material.id)) + 1;

     const newMaterial = {
       id: nextId,
       code: `BB${String(nextId).padStart(3, "0")}`,
       ...formData,
       name: materialName,
       minimumStock: Number(formData.minimumStock),
     };

     setMaterials((previous) => [...previous, newMaterial]);

     resetForm();
     setShowForm(false);

     showActionModal({
       type: "success",
       title: "Berhasil Ditambahkan!",
       message: `Bahan baku ${materialName} berhasil ditambahkan.`,
     });
   }
 };

const handleDelete = (material) => {
  showActionModal({
    type: "confirm",
    title: "Hapus Bahan Baku?",
    message: `Apakah Anda yakin ingin menghapus bahan baku ${material.name}?`,
    showCancel: true,
    confirmText: "Hapus",
    onConfirm: () => {
      const deletedItem = {
        ...material,
        deletedAt: new Date().toISOString().slice(0, 10),
      };

      setMaterials((previous) =>
        previous.filter((item) => item.id !== material.id),
      );

      setDeletedMaterials((previous) => [...previous, deletedItem]);

      showActionModal({
        type: "success",
        title: "Berhasil Dihapus!",
        message: `Bahan baku ${material.name} berhasil dipindahkan ke daftar bahan terhapus.`,
      });
    },
  });
};

  const handleCancel = () => {
    resetForm();
    setShowForm(false);
  };

  const openDeletedPage = () => {
    setShowDeleted(true);
    onDeletedPageChange?.(true);
  };

  const closeDeletedPage = () => {
    setShowDeleted(false);
    onDeletedPageChange?.(false);
  };

  if (showForm) {
    return (
      <section className="overflow-hidden rounded-xl bg-white shadow-sm">
        <div className="flex items-center gap-4 bg-[#a00000] px-6 py-5 text-white">
          <button
            type="button"
            onClick={handleCancel}
            className="text-2xl transition hover:opacity-70"
            aria-label="Kembali"
          >
            ←
          </button>

          <h1 className="text-lg font-semibold">
            {editingId ? "Edit Master Data Bahan" : "Tambah Master Data Bahan"}
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-8 p-6 md:grid-cols-2 md:p-8"
        >
          <div className="space-y-5">
            <div>
              <label
                htmlFor="material-name"
                className="mb-2 block text-sm font-medium text-gray-800"
              >
                Nama Bahan
              </label>

              <input
                id="material-name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Masukkan nama bahan"
                className="h-12 w-full rounded-xl border border-gray-300 px-4 text-sm outline-none transition focus:border-[#a00000] focus:ring-2 focus:ring-red-100"
                required
              />
            </div>

            <div>
              <label
                htmlFor="material-category"
                className="mb-2 block text-sm font-medium text-gray-800"
              >
                Kategori
              </label>

              <select
                id="material-category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="h-12 w-full rounded-xl border border-gray-300 bg-white px-4 text-sm outline-none focus:border-[#a00000] focus:ring-2 focus:ring-red-100"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="material-unit"
                className="mb-2 block text-sm font-medium text-gray-800"
              >
                Satuan
              </label>

              <select
                id="material-unit"
                name="unit"
                value={formData.unit}
                onChange={handleInputChange}
                className="h-12 w-full rounded-xl border border-gray-300 bg-white px-4 text-sm outline-none focus:border-[#a00000] focus:ring-2 focus:ring-red-100"
              >
                {units.map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="minimum-stock"
                className="mb-2 block text-sm font-medium text-gray-800"
              >
                Stok Minimum
              </label>

              <input
                id="minimum-stock"
                name="minimumStock"
                type="number"
                min="0"
                step="any"
                value={formData.minimumStock}
                onChange={handleInputChange}
                placeholder="Masukkan stok minimum"
                className="h-12 w-full rounded-xl border border-gray-300 px-4 text-sm outline-none focus:border-[#a00000] focus:ring-2 focus:ring-red-100"
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div>
              <label
                htmlFor="material-image"
                className="mb-2 block text-sm font-medium text-gray-800"
              >
                Gambar Bahan
              </label>

              <label
                htmlFor="material-image"
                className="flex min-h-64 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-gray-300 bg-gray-50 transition hover:border-[#a00000]"
              >
                {formData.image ? (
                  <img
                    src={formData.image}
                    alt="Preview bahan"
                    className="h-64 w-full object-contain p-4"
                  />
                ) : (
                  <div className="text-center text-gray-400">
                    <span className="text-4xl">＋</span>
                    <p className="mt-2 text-sm">Klik untuk memilih gambar</p>
                    <p className="mt-1 text-xs">PNG, JPG, atau JPEG</p>
                  </div>
                )}
              </label>

              <input
                id="material-image"
                type="file"
                accept="image/png,image/jpeg,image/jpg"
                onChange={handleImageChange}
                className="hidden"
              />
            </div>

            <button
              type="submit"
              className="h-12 w-full rounded-xl bg-green-700 text-sm font-semibold text-white shadow-sm transition hover:bg-green-800 active:scale-[0.99]"
            >
              {editingId ? "Simpan Perubahan" : "Simpan"}
            </button>
          </div>
        </form>
      </section>
    );
  }

  if (showDeleted) {
    return (
      <section className="-mx-4 -my-4 min-h-[calc(100vh-84px)] bg-[#eeeeee] md:-mx-6 md:-my-6">
        <div className="flex h-[84px] items-center gap-5 bg-[#a00000] px-6 text-white">
          <button
            type="button"
            onClick={closeDeletedPage}
            className="text-3xl transition hover:opacity-70"
            aria-label="Kembali"
          >
            ‹
          </button>

          <h1 className="text-base font-semibold">Bahan Terhapus</h1>
        </div>

        <div className="mx-4 mt-4 rounded-xl bg-white p-3 shadow-sm md:mx-8 md:p-5">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] border-collapse text-left text-sm">
              <thead className="bg-[#a00000] text-white">
                <tr>
                  <th className="rounded-tl-lg px-4 py-4 font-medium">Kode</th>

                  <th className="px-4 py-4 text-center font-medium">Gambar</th>

                  <th className="px-4 py-4 font-medium">Nama Bahan</th>

                  <th className="px-4 py-4 font-medium">Kategori</th>

                  <th className="px-4 py-4 font-medium">Satuan</th>

                  <th className="px-4 py-4 font-medium">Stok Minimum</th>

                  <th className="rounded-tr-lg px-4 py-4 font-medium">
                    Tanggal
                  </th>
                </tr>
              </thead>

              <tbody>
                {deletedMaterials.length === 0 ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-4 py-12 text-center text-gray-500"
                    >
                      Belum ada bahan baku terhapus.
                    </td>
                  </tr>
                ) : (
                  deletedMaterials.map((material) => (
                    <tr
                      key={material.id}
                      className="border-b-2 border-[#a00000]/70 text-gray-800"
                    >
                      <td className="px-4 py-4">{material.code}</td>

                      <td className="px-4 py-3">
                        <div className="flex justify-center">
                          {material.image ? (
                            <img
                              src={material.image}
                              alt={material.name}
                              className="h-10 w-12 object-contain"
                            />
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </div>
                      </td>

                      <td className="px-4 py-4">{material.name}</td>

                      <td className="px-4 py-4">{material.category}</td>

                      <td className="px-4 py-4">{material.unit}</td>

                      <td className="px-4 py-4">
                        {material.minimumStock} {material.unit}
                      </td>

                      <td className="px-4 py-4">{material.deletedAt}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative rounded-xl bg-white p-5 shadow-sm md:p-6">
      <div className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-800">
            Master Data Bahan Baku
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Kelola informasi bahan baku Kane Dimsum.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setCurrentPage(1);
            }}
            placeholder="Cari bahan..."
            className="h-10 min-w-0 rounded-lg border border-gray-300 px-4 text-sm outline-none focus:border-[#a00000] focus:ring-2 focus:ring-red-100 sm:w-60"
          />

          <button
            type="button"
            onClick={openAddForm}
            className="h-10 rounded-lg bg-green-700 px-5 text-sm font-medium text-white transition hover:bg-green-800"
          >
            + Tambah
          </button>

          <button
            type="button"
            onClick={openDeletedPage}
            className="h-10 rounded-lg bg-[#c90000] px-4 text-sm font-medium text-white transition hover:bg-[#a00000]"
          >
            List Bahan Terhapus
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px] table-fixed border-collapse text-sm">
          <colgroup>
            <col className="w-[6%]" />
            <col className="w-[11%]" />
            <col className="w-[12%]" />
            <col className="w-[19%]" />
            <col className="w-[15%]" />
            <col className="w-[10%]" />
            <col className="w-[14%]" />
            <col className="w-[13%]" />
          </colgroup>

          <thead className="bg-[#a00000] text-white">
            <tr>
              <th className="rounded-tl-lg px-3 py-3 text-center font-medium">
                No
              </th>

              <th className="px-3 py-3 text-center font-medium">Kode</th>

              <th className="px-3 py-3 text-center font-medium">Gambar</th>

              <th className="px-3 py-3 text-center font-medium">Nama Bahan</th>

              <th className="px-3 py-3 text-center font-medium">Kategori</th>

              <th className="px-3 py-3 text-center font-medium">Satuan</th>

              <th className="px-3 py-3 text-center font-medium">
                Stok Minimum
              </th>

              <th className="rounded-tr-lg px-3 py-3 text-center font-medium">
                Aksi
              </th>
            </tr>
          </thead>

          <tbody>
            {displayedMaterials.length === 0 ? (
              <tr>
                <td
                  colSpan="8"
                  className="px-4 py-12 text-center text-gray-500"
                >
                  Bahan baku tidak ditemukan.
                </td>
              </tr>
            ) : (
              displayedMaterials.map((material, index) => (
                <tr
                  key={material.id}
                  className="border-b border-[#a00000] transition hover:bg-red-50/40"
                >
                  <td className="px-3 py-3 text-center whitespace-nowrap">
                    {(currentPage - 1) * rowsPerPage + index + 1}
                  </td>

                  <td className="px-3 py-3 text-center whitespace-nowrap">
                    {material.code}
                  </td>

                  <td className="px-3 py-3">
                    <div className="flex justify-center">
                      {material.image ? (
                        <img
                          src={material.image}
                          alt={material.name}
                          className="h-9 w-12 object-contain"
                        />
                      ) : (
                        <span className="text-xs text-gray-400">-</span>
                      )}
                    </div>
                  </td>

                  <td className="px-3 py-3 text-center font-medium text-gray-800">
                    {material.name}
                  </td>

                  <td className="px-3 py-3 text-center">{material.category}</td>

                  <td className="px-3 py-3 text-center">{material.unit}</td>

                  <td className="px-3 py-3 text-center whitespace-nowrap">
                    {material.minimumStock} {material.unit}
                  </td>

                  <td className="px-3 py-3">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditForm(material)}
                        className="rounded-md bg-[#a00000] px-3 py-2 text-xs font-medium text-white transition hover:bg-[#800000]"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(material)}
                        className="rounded-md bg-red-100 px-3 py-2 text-xs font-medium text-red-700 transition hover:bg-red-200"
                      >
                        Hapus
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
          {filteredMaterials.length === 0
            ? 0
            : (currentPage - 1) * rowsPerPage + 1}
          {" - "}
          {Math.min(currentPage * rowsPerPage, filteredMaterials.length)}
          {" dari "}
          {filteredMaterials.length} bahan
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
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((page) => page - 1)}
            className="h-9 rounded-md border border-gray-300 px-3 text-sm disabled:opacity-40"
          >
            ‹
          </button>

          <span className="px-2 text-xs text-gray-600">
            Halaman {currentPage} dari {totalPages}
          </span>

          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((page) => page + 1)}
            className="h-9 rounded-md border border-gray-300 px-3 text-sm disabled:opacity-40"
          >
            ›
          </button>
        </div>
      </div>

      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-[420px] rounded-lg bg-white px-6 py-7 text-center shadow-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#a00000] text-4xl font-bold text-white">
              !
            </div>

            <p className="mx-auto mt-5 max-w-[300px] text-sm font-medium leading-relaxed text-gray-900">
              Apakah anda ingin menghapus master data bahan baku ini?
            </p>

            <div className="mt-6 flex justify-center gap-5">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="min-w-24 rounded-md bg-green-700 px-5 py-2 text-sm font-semibold text-white transition hover:bg-green-800"
              >
                Batal
              </button>

            </div>
          </div>
        </div>
      )}

      <ActionModal
        isOpen={modal.isOpen}
        type={modal.type}
        title={modal.title}
        message={modal.message}
        confirmText={modal.confirmText}
        showCancel={modal.showCancel}
        onCancel={closeModal}
        onConfirm={() => {
          const action = modal.onConfirm;
          closeModal();

          if (action) {
            action();
          }
        }}
      />
    </section>
  );
}

export default MasterData;
