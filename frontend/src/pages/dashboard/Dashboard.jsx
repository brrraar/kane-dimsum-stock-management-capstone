import { useCallback, useEffect, useState } from "react";

import {
  FiPackage,
  FiAlertTriangle,
  FiXCircle,
  FiActivity,
} from "react-icons/fi";

import api from "../../services/api";
import DashboardCharts from "./DashboardCharts";

const initialSummary = {
  totalMaterials: 0,
  lowStock: 0,
  outOfStock: 0,
  totalTransactions: 0,
};

const initialInventoryStatus = {
  total: 0,
  safe: 0,
  low: 0,
  empty: 0,
};

const formatNumber = (value) =>
  new Intl.NumberFormat("id-ID").format(Number(value || 0));

const cards = [
  {
    title: "Total Bahan Baku",
    key: "totalMaterials",
    description: "Jumlah seluruh bahan baku aktif",
    icon: FiPackage,
    color: "text-primary",
  },
  {
    title: "Stok Menipis",
    key: "lowStock",
    description: "Bahan baku perlu diperhatikan",
    icon: FiAlertTriangle,
    color: "text-yellow-600",
  },
  {
    title: "Stok Habis",
    key: "outOfStock",
    description: "Bahan baku tidak tersedia",
    icon: FiXCircle,
    color: "text-red-600",
  },
  {
    title: "Total Transaksi",
    key: "totalTransactions",
    description: "Transaksi persediaan bulan ini",
    icon: FiActivity,
    color: "text-green-700",
  },
];

function DashboardCard({ title, value, description, icon: Icon, color }) {
  return (
    <div className="flex min-h-[130px] flex-col justify-between rounded-xl border border-app-border bg-app-card p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-default">{title}</p>

          <h2 className={`mt-3 text-2xl font-bold ${color}`}>
            {formatNumber(value)}
          </h2>
        </div>

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-light text-primary">
          <Icon size={20} />
        </div>
      </div>

      <p className="mt-3 text-xs text-default">{description}</p>
    </div>
  );
}

function getLastSevenDays(rows) {
  const map = new Map(
    rows.map((item) => [
      item.date,
      {
        incoming: Number(item.incoming || 0),
        outgoing: Number(item.outgoing || 0),
      },
    ]),
  );

  const result = [];

  for (let index = 6; index >= 0; index--) {
    const date = new Date();

    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - index);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    const dateKey = `${year}-${month}-${day}`;

    const movement = map.get(dateKey) || {
      incoming: 0,
      outgoing: 0,
    };

    result.push({
      date: dateKey,
      ...movement,
    });
  }

  return result;
}

export default function Dashboard() {
  const [summary, setSummary] = useState(initialSummary);

  const [inventoryStatus, setInventoryStatus] = useState(
    initialInventoryStatus,
  );

  const [dailyMovement, setDailyMovement] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/dashboard");

      const data = response.data?.data;

      if (!data) {
        throw new Error("Format data dashboard tidak valid.");
      }

      setSummary({
        ...initialSummary,
        ...data.summary,
      });

      setInventoryStatus({
        ...initialInventoryStatus,
        ...data.inventoryStatus,
      });

      setDailyMovement(getLastSevenDays(data.dailyMovement || []));
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Gagal mengambil data dashboard.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  

return (
  <section className="w-full min-w-0 overflow-hidden rounded-xl border border-app-border bg-app-card p-4 shadow-sm md:p-6">
    <div className="space-y-5 font-sans">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-heading">Dashboard</h1>

          <p className="mt-1 text-sm text-default">
            Ringkasan informasi persediaan bahan baku Kane Dimsum.
          </p>
        </div>

        <p className="text-xs text-default">
          {new Date().toLocaleDateString("id-ID", {
            weekday: "long",
            day: "2-digit",
            month: "long",
            year: "numeric",
          })}
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="flex flex-col gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between">
          <span>{error}</span>

          <button
            type="button"
            onClick={loadDashboard}
            className="rounded-md bg-red-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-700"
          >
            Coba Lagi
          </button>
        </div>
      )}

      {/* Summary Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const { key, ...cardProps } = card;

          return (
            <DashboardCard
              key={key}
              {...cardProps}
              value={loading ? "-" : summary[key]}
            />
          );
        })}
      </section>

      {/* Charts */}
      {loading ? (
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          {[1, 2].map((item) => (
            <div
              key={item}
              className="flex min-h-64 animate-pulse items-center justify-center rounded-xl border border-app-border bg-app-card"
            >
              <span className="text-sm text-default">Memuat grafik...</span>
            </div>
          ))}
        </div>
      ) : !error ? (
        <DashboardCharts
          inventoryStatus={inventoryStatus}
          dailyMovement={dailyMovement}
        />
      ) : null}
    </div>
  </section>
);


}
