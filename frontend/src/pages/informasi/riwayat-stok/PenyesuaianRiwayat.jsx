import { FiArrowLeft } from "react-icons/fi";

const inputClass =
  "w-full rounded-md border border-app-border bg-app-bg px-3 py-2.5 text-sm text-default outline-none";

export default function PenyesuaianRiwayat({ transaction, onBack }) {
  const details = [
    { label: "ID Transaksi", value: transaction.id },
    { label: "Jenis Transaksi", value: transaction.type },
    { label: "Tanggal", value: transaction.date },
    { label: "Waktu", value: transaction.time },
    { label: "Kode Bahan Baku", value: transaction.materialCode },
    { label: "Nama Bahan Baku", value: transaction.materialName },
    {
      label: "Jumlah",
      value: `${transaction.quantity} ${transaction.unit}`,
    },
    { label: "Batch", value: transaction.batch || "-" },
    { label: "Supplier", value: transaction.supplier || "-" },
    { label: "Nama Pegawai", value: transaction.userName || "-" },
    { label: "Catatan", value: transaction.notes || "-" },
  ];

  return (
    <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-xl border border-app-border bg-app-card font-sans shadow-sm">
      <header className="flex items-center gap-3 bg-primary px-5 py-4 text-white">
        <button
          type="button"
          onClick={onBack}
          aria-label="Kembali"
          className="rounded-lg p-1 transition hover:bg-white/15"
        >
          <FiArrowLeft size={21} />
        </button>

        <h1 className="text-lg font-semibold">Detail Riwayat Stok</h1>
      </header>

      <div className="p-5 md:px-10 md:py-8">
        <div className="rounded-2xl border border-app-border p-5 shadow-sm md:px-7 md:py-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {details.map((item) => (
              <label key={item.label} className="block">
                <span className="mb-1 block text-sm font-medium text-heading">
                  {item.label}
                </span>

                <input
                  type="text"
                  value={item.value ?? "-"}
                  readOnly
                  className={inputClass}
                />
              </label>
            ))}
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onBack}
            className="min-h-12 rounded-lg bg-primary px-8 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover"
          >
            Kembali
          </button>
        </div>
      </div>
    </div>
  );
}
