function Dashboard() {
  const cards = [
    "Total Bahan Baku",
    "Stok Menipis",
    "Stok Habis",
    "Total Transaksi",
  ];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-gray-800">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Ringkasan informasi persediaan bahan baku Kane Dimsum.
        </p>
      </div>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card}
            className="flex min-h-28 flex-col justify-between rounded-xl bg-white p-5 shadow-sm"
          >
            <p className="text-sm text-gray-500">{card}</p>
            <h2 className="text-2xl font-bold text-[#a00000]">-</h2>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-5">
        <div className="flex min-h-64 items-center justify-center rounded-xl bg-white p-5 shadow-sm xl:col-span-2">
          <p className="text-sm text-gray-400">Grafik Persediaan Bahan Baku</p>
        </div>

        <div className="flex min-h-64 items-center justify-center rounded-xl bg-white p-5 shadow-sm xl:col-span-3">
          <p className="text-sm text-gray-400">Grafik Pergerakan Stok</p>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="flex min-h-64 items-center justify-center rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-400">Grafik Stok Masuk</p>
        </div>

        <div className="flex min-h-64 items-center justify-center rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-400">Grafik Stok Keluar</p>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
