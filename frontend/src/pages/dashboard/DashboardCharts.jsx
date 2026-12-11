import {
  FiBarChart2,
  FiArrowDownCircle,
  FiArrowUpCircle,
} from "react-icons/fi";

const formatNumber = (value) =>
  new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 2,
  }).format(Number(value || 0));

function ChartCard({ title, subtitle, icon: Icon, children, className = "" }) {
  return (
    <div
      className={`flex h-full w-full min-w-0 flex-col overflow-hidden rounded-xl border border-gray-200 bg-white p-5 shadow-sm ${className}`}
    >
      <div className="mb-5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-gray-800">{title}</h3>

          {subtitle && <p className="mt-1 text-xs text-gray-500">{subtitle}</p>}
        </div>

        {Icon && (
          <div className="shrink-0 rounded-lg bg-primary-light p-2 text-primary">
            <Icon size={18} />
          </div>
        )}
      </div>

      <div className="w-full min-w-0 flex-1">{children}</div>
    </div>
  );
}

function InventoryChart({ data }) {
  const total = Number(data.total || 0);
  const safe = Number(data.safe || 0);
  const low = Number(data.low || 0);
  const empty = Number(data.empty || 0);

  const safePercent = total ? (safe / total) * 100 : 0;
  const lowPercent = total ? (low / total) * 100 : 0;
  const emptyPercent = total ? (empty / total) * 100 : 0;

  return (
    <ChartCard
      title="Grafik Persediaan Bahan Baku"
      subtitle="Kondisi stok seluruh bahan baku aktif"
      icon={FiBarChart2}
    >
      <div className="flex min-w-0 flex-col items-center gap-6 sm:flex-row">
        {/* Donut Chart */}
        <div
          className="relative flex h-36 w-36 shrink-0 items-center justify-center rounded-full"
          style={{
            background: total
              ? `conic-gradient(
                  #16a34a 0% ${safePercent}%,
                  #eab308 ${safePercent}% ${safePercent + lowPercent}%,
                  #dc2626 ${safePercent + lowPercent}% 100%
                )`
              : "#e5e7eb",
          }}
        >
          <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-app-card">
            <span className="text-2xl font-bold text-heading">
              {formatNumber(total)}
            </span>

            <span className="text-[10px] text-default">Total Bahan</span>
          </div>
        </div>

        {/* Legend */}
        <div className="w-full min-w-0 space-y-4">
          {[
            {
              label: "Stok Aman",
              value: safe,
              color: "bg-green-600",
              percent: safePercent,
            },
            {
              label: "Stok Menipis",
              value: low,
              color: "bg-yellow-500",
              percent: lowPercent,
            },
            {
              label: "Stok Habis",
              value: empty,
              color: "bg-red-600",
              percent: emptyPercent,
            },
          ].map((item) => (
            <div key={item.label} className="min-w-0">
              <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                <span className="flex min-w-0 items-center gap-2 text-default">
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full ${item.color}`}
                  />

                  <span className="truncate">{item.label}</span>
                </span>

                <span className="shrink-0 font-semibold text-heading">
                  {item.value} ({formatNumber(item.percent)}%)
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-app-bg">
                <div
                  className={`h-full rounded-full ${item.color}`}
                  style={{
                    width: `${item.percent}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </ChartCard>
  );
}

function DailyBarChart({ data, type }) {
  const key = type === "incoming" ? "incoming" : "outgoing";

  const color = type === "incoming" ? "bg-green-600" : "bg-primary";

  const maxValue = Math.max(1, ...data.map((item) => Number(item[key] || 0)));

  return (
    <div className="w-full min-w-0 overflow-hidden">
      <div className="flex h-44 w-full min-w-0 items-end justify-around gap-2 overflow-hidden border-b border-app-border px-1">
        {data.map((item) => {
          const value = Number(item[key] || 0);
          const height = (value / maxValue) * 100;

          return (
            <div
              key={item.date}
              className="flex h-full min-w-0 flex-1 flex-col items-center justify-end"
            >
              <span className="mb-1 max-w-full truncate text-[9px] font-medium text-heading">
                {value > 0 ? formatNumber(value) : ""}
              </span>

              <div className="flex h-[75%] w-full items-end justify-center">
                <div
                  className={`w-full max-w-8 rounded-t-md ${color} transition-all`}
                  style={{
                    height: `${height}%`,
                    minHeight: value > 0 ? "3px" : "0",
                  }}
                />
              </div>

              <span className="mt-2 whitespace-nowrap text-[9px] text-default">
                {new Date(`${item.date}T00:00:00`).toLocaleDateString("id-ID", {
                  day: "2-digit",
                  month: "short",
                })}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MovementChart({ data }) {
  const maxValue = Math.max(
    1,
    ...data.flatMap((item) => [
      Number(item.incoming || 0),
      Number(item.outgoing || 0),
    ]),
  );

  return (
    <div className="w-full min-w-0 overflow-hidden">
      {/* Legend */}
      <div className="mb-4 flex flex-wrap justify-end gap-4 text-xs text-default">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-green-600" />
          Stok Masuk
        </span>

        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-primary" />
          Stok Keluar
        </span>
      </div>

      {/* Chart */}
      <div className="flex h-44 w-full min-w-0 items-end justify-around gap-2 overflow-hidden border-b border-app-border px-1">
        {data.map((item) => {
          const incoming = Number(item.incoming || 0);
          const outgoing = Number(item.outgoing || 0);

          return (
            <div
              key={item.date}
              className="flex h-full min-w-0 flex-1 flex-col items-center justify-end"
            >
              <div className="flex h-[75%] w-full items-end justify-center gap-1">
                <div
                  className="w-full max-w-4 rounded-t bg-green-600"
                  style={{
                    height: `${(incoming / maxValue) * 100}%`,
                    minHeight: incoming > 0 ? "3px" : "0",
                  }}
                />

                <div
                  className="w-full max-w-4 rounded-t bg-primary"
                  style={{
                    height: `${(outgoing / maxValue) * 100}%`,
                    minHeight: outgoing > 0 ? "3px" : "0",
                  }}
                />
              </div>

              <span className="mt-2 whitespace-nowrap text-[9px] text-default">
                {new Date(`${item.date}T00:00:00`).toLocaleDateString("id-ID", {
                  day: "2-digit",
                  month: "short",
                })}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function DashboardCharts({ inventoryStatus, dailyMovement }) {
  return (
    <div className="space-y-5">
      <section className="grid grid-cols-1 items-stretch gap-5 xl:grid-cols-5">
        {/* Grafik Persediaan Bahan Baku */}
        <div className="flex min-w-0 xl:col-span-2">
          <InventoryChart data={inventoryStatus} />
        </div>

        {/* Grafik Pergerakan Stok */}
        <div className="flex min-w-0 xl:col-span-3">
          <ChartCard
            title="Grafik Pergerakan Stok"
            subtitle="Pergerakan stok masuk dan keluar selama 7 hari terakhir"
            icon={FiBarChart2}
          >
            <MovementChart data={dailyMovement} />
          </ChartCard>
        </div>
      </section>

      {/* Grafik Stok Masuk dan Keluar */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <ChartCard
          title="Grafik Stok Masuk"
          subtitle="Riwayat penambahan bahan baku selama 7 hari terakhir"
          icon={FiArrowDownCircle}
        >
          <DailyBarChart data={dailyMovement} type="incoming" />
        </ChartCard>

        <ChartCard
          title="Grafik Stok Keluar"
          subtitle="Riwayat penggunaan bahan baku selama 7 hari terakhir"
          icon={FiArrowUpCircle}
        >
          <DailyBarChart data={dailyMovement} type="outgoing" />
        </ChartCard>
      </section>
    </div>
  );
}
