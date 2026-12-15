import { useCallback, useEffect, useMemo, useState } from "react";

import {
  FiPackage,
  FiCalendar,
  FiTrendingUp,
  FiActivity,
  FiAlertCircle,
  FiRefreshCw,
} from "react-icons/fi";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceArea,
} from "recharts";

import api from "../../../services/api";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

const formatNumber = (value) =>
  new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 1,
  }).format(Number(value || 0));

const formatPeriod = (period) => {
  if (!period) return "-";

  const [year, month] = period.split("-").map(Number);

  return `${MONTHS[month - 1]} ${year}`;
};

const getMonthLabel = (period) => {
  if (!period) return "-";

  const [year, month] = period.split("-").map(Number);

  if (month === 1 && year !== 2026) {
    return `Jan '${String(year).slice(-2)}`;
  }

  return MONTHS[month - 1] || "-";
};

/* ================================
   SUMMARY CARD
================================ */

function SummaryCard({
  title,
  value,
  description,
  icon: Icon,
  iconColor = "text-primary",
  iconBackground = "bg-primary-light",
}) {
  return (
    <div className="flex min-h-[105px] items-start justify-between gap-3 rounded-xl border border-app-border bg-app-card p-4 shadow-sm transition-shadow hover:shadow-md">
      <div className="min-w-0">
        <p className="text-xs font-medium text-default">{title}</p>

        <h2 className="mt-2 text-2xl font-bold text-heading">{value}</h2>

        {description && (
          <p className="mt-1 text-[11px] text-default">{description}</p>
        )}
      </div>

      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${iconBackground} ${iconColor}`}
      >
        <Icon size={18} />
      </div>
    </div>
  );
}

/* ================================
   CUSTOM TOOLTIP
================================ */

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  const actual = payload.find((item) => item.dataKey === "actual");

  const prediction = payload.find((item) => item.dataKey === "prediction");

  const isAnchor = prediction?.payload?.anchor;

  return (
    <div className="rounded-lg border border-app-border bg-app-card p-3 shadow-lg">
      <p className="mb-2 text-xs font-semibold text-heading">
        {formatPeriod(label)}
      </p>

      {actual?.value != null && (
        <div className="mb-1 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-blue-600" />

          <span className="text-xs text-default">Aktual:</span>

          <span className="text-xs font-semibold text-heading">
            {formatNumber(actual.value)}
          </span>
        </div>
      )}

      {prediction?.value != null && !isAnchor && (
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-amber-500" />

          <span className="text-xs text-default">Prediksi:</span>

          <span className="text-xs font-semibold text-heading">
            {formatNumber(prediction.value)}
          </span>
        </div>
      )}
    </div>
  );
}

function ProductForecastChart({ product }) {
  const actualData = product.data.filter((item) => item.Jenis === "Aktual");

  const predictionData = product.data.filter(
    (item) => item.Jenis === "Prediksi",
  );

  const lastActual = actualData[actualData.length - 1];

  const previousActual = actualData[actualData.length - 2];

  const averageActual =
    actualData.length > 0
      ? actualData.reduce(
          (total, item) => total + Number(item.Jumlah_Terjual),
          0,
        ) / actualData.length
      : 0;

  const forecastTotal = predictionData.reduce(
    (total, item) => total + Number(item.Jumlah_Terjual),
    0,
  );

  const percentageChange =
    previousActual && Number(previousActual.Jumlah_Terjual) !== 0
      ? ((Number(lastActual.Jumlah_Terjual) -
          Number(previousActual.Jumlah_Terjual)) /
          Number(previousActual.Jumlah_Terjual)) *
        100
      : null;

  const chartData = product.data.map((item) => ({
    period: item.Periode,
    actual: item.Jenis === "Aktual" ? Number(item.Jumlah_Terjual) : null,
    prediction: item.Jenis === "Prediksi" ? Number(item.Jumlah_Terjual) : null,
    type: item.Jenis,
    anchor: false,
  }));

  // Sambungkan garis prediksi dari aktual terakhir.
  const lastActualIndex = chartData.findIndex(
    (item) => item.period === lastActual?.Periode,
  );

  if (lastActualIndex >= 0) {
    chartData[lastActualIndex].prediction = Number(lastActual.Jumlah_Terjual);

    chartData[lastActualIndex].anchor = true;
  }

  const firstForecastPeriod = predictionData[0]?.Periode;

  const lastForecastPeriod = predictionData[predictionData.length - 1]?.Periode;

  return (
    <section className="overflow-hidden rounded-xl border border-app-border bg-app-card p-4 shadow-sm md:p-5">
      {/* Chart Header */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-red-200 bg-red-50 px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-primary">
              Grafik Prediksi Produk
            </span>

            <span className="text-[10px] text-default">Aktual vs Prediksi</span>
          </div>

          <h2 className="text-sm font-bold text-heading">{product.name}</h2>
        </div>

        {/* Legend */}
        <div className="flex shrink-0 items-center gap-3 self-start rounded-lg border border-app-border px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-blue-600" />

            <span className="text-[10px] text-default">Aktual</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-500" />

            <span className="text-[10px] text-default">Prediksi</span>
          </div>
        </div>
      </div>

      {/* Product Statistics */}
      <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
        <div className="rounded-lg border border-app-border bg-app-bg p-3">
          <p className="text-[10px] text-default">
            Aktual Terakhir ({formatPeriod(lastActual?.Periode)})
          </p>

          <div className="mt-1 flex flex-wrap items-center gap-2">
            <span className="text-lg font-bold text-heading">
              {formatNumber(lastActual?.Jumlah_Terjual)}
            </span>

            {percentageChange !== null && (
              <span
                className={`rounded-md px-1.5 py-1 text-[9px] font-semibold ${
                  percentageChange >= 0
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {percentageChange > 0 ? "+" : ""}
                {formatNumber(percentageChange)}% vs sebelumnya
              </span>
            )}
          </div>
        </div>

        <div className="rounded-lg border border-app-border bg-app-bg p-3">
          <p className="text-[10px] text-default">
            Rata-rata Aktual ({actualData.length} Bulan)
          </p>

          <p className="mt-1 text-lg font-bold text-heading">
            {formatNumber(averageActual)}

            <span className="ml-1 text-[10px] font-normal text-default">
              porsi/bln
            </span>
          </p>
        </div>

        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
          <p className="text-[10px] text-amber-700">
            Prediksi {predictionData.length} Bulan
          </p>

          <p className="mt-1 text-lg font-bold text-amber-700">
            {formatNumber(forecastTotal)}

            <span className="ml-1 text-[10px] font-normal">total porsi</span>
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="h-[260px] w-full sm:h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{
              top: 12,
              right: 12,
              left: -15,
              bottom: 5,
            }}
          >
            <CartesianGrid
              stroke="#E5E7EB"
              strokeDasharray="3 3"
              vertical={false}
            />

            {firstForecastPeriod && lastForecastPeriod && (
              <ReferenceArea
                x1={firstForecastPeriod}
                x2={lastForecastPeriod}
                fill="#F59E0B"
                fillOpacity={0.06}
                strokeOpacity={0}
              />
            )}

            <XAxis
              dataKey="period"
              tickFormatter={getMonthLabel}
              tick={{
                fontSize: 10,
                fill: "#9CA3AF",
              }}
              axisLine={{ stroke: "#E5E7EB" }}
              tickLine={false}
              interval={0}
            />

            <YAxis
              allowDecimals={false}
              tick={{
                fontSize: 10,
                fill: "#9CA3AF",
              }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip content={<CustomTooltip />} />

            {/* Actual Line */}
            <Line
              type="monotone"
              dataKey="actual"
              name="Aktual"
              stroke="#2563EB"
              strokeWidth={2}
              connectNulls={false}
              dot={{
                r: 3,
                fill: "#FFFFFF",
                stroke: "#2563EB",
                strokeWidth: 2,
              }}
              activeDot={{
                r: 5,
                fill: "#2563EB",
              }}
            />

            {/* Prediction Line */}
            <Line
              type="monotone"
              dataKey="prediction"
              name="Prediksi"
              stroke="#F59E0B"
              strokeWidth={2}
              strokeDasharray="5 4"
              connectNulls={false}
              dot={{
                r: 3,
                fill: "#FFFFFF",
                stroke: "#F59E0B",
                strokeWidth: 2,
              }}
              activeDot={{
                r: 5,
                fill: "#F59E0B",
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Chart Footer */}
      <div className="mt-2 flex items-center justify-between text-[9px] text-default">
        <span>Satuan: Porsi terjual per bulan</span>

        <span>
          {formatPeriod(product.data[0]?.Periode)} -{" "}
          {formatPeriod(product.data[product.data.length - 1]?.Periode)}
        </span>
      </div>
    </section>
  );
}

/* ================================
   MAIN PAGE
================================ */

export default function PrediksiPenjualan() {
  const [products, setProducts] = useState([]);

  const [summary, setSummary] = useState({
    totalProducts: 0,
    actualMonths: 0,
    forecastMonths: 0,
    lastActualPeriod: null,
    forecastStart: null,
    forecastEnd: null,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [aiForecast, setAiForecast] = useState(null);

  /* FETCH FORECAST DATA */
  const loadForecast = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [response, aiRes] = await Promise.all([
        api.get("/forecast"),
        api.get("/forecast/ai").catch(() => null),
      ]);
      if (aiRes?.data?.data) {
        setAiForecast(aiRes.data.data);
      }

      const data = response.data?.data;

      if (!data) {
        throw new Error("Format data prediksi penjualan tidak valid.");
      }

      setProducts(
        (data.products || []).map((product) => ({
          ...product,
          data: (product.data || []).map((item) => ({
            ...item,
            Tahun: Number(item.Tahun),
            Bulan: Number(item.Bulan),
            Jumlah_Terjual: Number(item.Jumlah_Terjual || 0),
          })),
        })),
      );

      setSummary({
        totalProducts: Number(data.summary?.totalProducts || 0),
        actualMonths: Number(data.summary?.actualMonths || 0),
        forecastMonths: Number(data.summary?.forecastMonths || 0),
        lastActualPeriod: data.summary?.lastActualPeriod || null,
        forecastStart: data.summary?.forecastStart || null,
        forecastEnd: data.summary?.forecastEnd || null,
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Gagal mengambil data prediksi penjualan.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadForecast();
  }, [loadForecast]);

  /* FORECAST PERIOD */
  const forecastMonths = useMemo(() => {
    return [
      ...new Set(
        products.flatMap((product) =>
          product.data
            .filter((item) => item.Jenis === "Prediksi")
            .map((item) => item.Periode),
        ),
      ),
    ].sort();
  }, [products]);

  return (
    <section className="w-full min-w-0 space-y-5 overflow-hidden rounded-xl border border-app-border bg-app-card p-4 shadow-sm md:p-6">
      {/* PAGE HEADER */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

        <button
          type="button"
          onClick={loadForecast}
          disabled={loading}
          className="flex h-9 items-center justify-center gap-2 self-start rounded-lg border border-app-border px-3 text-xs font-medium text-default transition hover:bg-app-bg disabled:opacity-50 sm:self-center"
        >
          <FiRefreshCw size={14} className={loading ? "animate-spin" : ""} />
          Refresh Data
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SummaryCard
          title="Total Produk"
          value={`${summary.totalProducts} Produk`}
          description="Produk yang memiliki data forecasting"
          icon={FiPackage}
        />

        <SummaryCard
          title="Periode Prediksi"
          value={`${summary.forecastMonths} Bulan`}
          description={
            summary.forecastStart && summary.forecastEnd
              ? `${formatPeriod(summary.forecastStart)} - ${formatPeriod(summary.forecastEnd)}`
              : "Belum tersedia"
          }
          icon={FiCalendar}
          iconColor="text-amber-600"
          iconBackground="bg-amber-50"
        />
      </div>

      {/* INFORMATION */}
      <div className="flex flex-col gap-2 rounded-lg border border-blue-100 bg-blue-50 p-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <FiActivity className="shrink-0 text-blue-600" size={17} />

          <p className="text-xs text-blue-800">
            Grafik membandingkan data aktual dan hasil prediksi penjualan.
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-[10px] font-medium text-blue-700">
          <FiTrendingUp size={13} />
          {forecastMonths.length} bulan forecasting
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="flex flex-col gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <FiAlertCircle size={17} />
            <span>{error}</span>
          </div>

          <button
            type="button"
            onClick={loadForecast}
            className="rounded-md bg-red-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-700"
          >
            Coba Lagi
          </button>
        </div>
      )}

      {/* LOADING */}
      {loading ? (
        <div className="flex min-h-[250px] items-center justify-center rounded-xl border border-app-border bg-app-bg">
          <FiRefreshCw className="mr-2 animate-spin text-primary" size={18} />

          <span className="text-sm text-default">Memuat data prediksi...</span>
        </div>
      ) : error ? null : products.length === 0 ? (
        /* EMPTY STATE */
        <div className="flex min-h-[220px] flex-col items-center justify-center rounded-xl border border-app-border bg-app-bg p-6 text-center">
          <FiPackage size={35} className="mb-3 text-gray-300" />

          <p className="text-sm font-semibold text-heading">
            Belum ada data prediksi penjualan
          </p>

          <p className="mt-1 text-xs text-default">
            Data forecasting produk belum tersedia.
          </p>
        </div>
      ) : (
        /* PRODUCT CHARTS */
        <div className="space-y-5">
          {aiForecast && (
            <div className="space-y-4 rounded-xl border border-app-border bg-app-bg p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-bold text-heading">
                    Evaluasi Model AI: Prophet vs SARIMA vs Baseline
                  </h2>
                  <p className="text-xs text-default">
                    Model terpilih: <span className="font-semibold text-primary">{aiForecast.model}</span> · Data sampai {aiForecast.data_sampai}
                  </p>
                </div>
              </div>

              {aiForecast.perbandingan && (
                <div className="overflow-x-auto rounded-lg border border-app-border bg-app-card p-3">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-app-border text-default">
                        <th className="py-2 pr-3">Model</th>
                        <th className="py-2 pr-3 text-right">MAE Harian</th>
                        <th className="py-2 pr-3 text-right">WAPE Harian</th>
                        <th className="py-2 pr-3 text-right">MAE Mingguan</th>
                        <th className="py-2 pr-3 text-right">RMSE Mingguan</th>
                        <th className="py-2 text-right">WAPE Mingguan</th>
                      </tr>
                    </thead>
                    <tbody>
                      {aiForecast.perbandingan.map((row) => {
                        const isBest = row.model === aiForecast.model;
                        return (
                          <tr
                            key={row.model}
                            className={`border-b border-app-border/60 last:border-0 ${isBest ? "bg-primary-light/50 font-semibold text-heading" : ""}`}
                          >
                            <td className="py-2 pr-3">
                              {row.model}
                              {isBest && (
                                <span className="ml-2 rounded bg-primary px-1.5 py-0.5 text-[10px] text-white">
                                  Terpilih
                                </span>
                              )}
                            </td>
                            <td className="py-2 pr-3 text-right">{row.MAE_harian}</td>
                            <td className="py-2 pr-3 text-right">{row["WAPE_%_harian"]}%</td>
                            <td className="py-2 pr-3 text-right">{row.MAE_mingguan}</td>
                            <td className="py-2 pr-3 text-right">{row.RMSE_mingguan}</td>
                            <td className="py-2 text-right">{row["WAPE_%_mingguan"]}%</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {aiForecast.prediksi && (
                <div className="overflow-x-auto rounded-lg border border-app-border bg-app-card p-3">
                  <h3 className="mb-2 text-xs font-semibold text-heading">
                    Prediksi Penjualan Total 14 Hari ke Depan (pcs)
                  </h3>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-7">
                    {aiForecast.prediksi.map((p) => (
                      <div
                        key={p.tanggal}
                        className="rounded-lg border border-app-border bg-app-bg p-2 text-center"
                      >
                        <p className="text-[10px] text-default">{p.tanggal}</p>
                        <p className="mt-0.5 text-sm font-bold text-primary">{p.pcs} pcs</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {products.map((product) => (
            <ProductForecastChart key={product.name} product={product} />
          ))}
        </div>
      )}

      {/* FOOTER */}
      <div className="border-t border-app-border pt-4">
        <p className="text-[10px] leading-relaxed text-default">
          Catatan: Data prediksi merupakan hasil perhitungan model forecasting.
          Hasil aktual dan prediksi ditampilkan secara terpisah untuk memudahkan
          analisis tren penjualan.
        </p>
      </div>
    </section>
  );
}
