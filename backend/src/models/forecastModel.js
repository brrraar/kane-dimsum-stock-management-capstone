import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_PATH = path.resolve(__dirname, "../data/forecasting_data.json");

const loadForecastData = async () => {
  let rawData;

  try {
    rawData = await fs.readFile(DATA_PATH, "utf-8");
  } catch (error) {
    error.message = `File forecasting tidak ditemukan: ${DATA_PATH}`;
    throw error;
  }

  const data = JSON.parse(rawData);

  if (!Array.isArray(data)) {
    throw new Error("Format data forecasting harus berupa array.");
  }

  return data.map((item) => {
    if (
      !item["Nama Barang"] ||
      !item.Periode ||
      !["Aktual", "Prediksi"].includes(item.Jenis) ||
      !Number.isFinite(Number(item.Jumlah_Terjual))
    ) {
      throw new Error(
        "Terdapat format baris data forecasting yang tidak valid.",
      );
    }

    return {
      year: Number(item.Tahun),
      month: Number(item.Bulan),
      productName: String(item["Nama Barang"]),
      quantity: Number(item.Jumlah_Terjual),
      type: item.Jenis,
      period: String(item.Periode),
    };
  });
};

const groupByProduct = (records) => {
  const grouped = new Map();

  records.forEach((item) => {
    if (!grouped.has(item.productName)) {
      grouped.set(item.productName, []);
    }

    grouped.get(item.productName).push({
      Tahun: item.year,
      Bulan: item.month,
      "Nama Barang": item.productName,
      Jumlah_Terjual: item.quantity,
      Jenis: item.type,
      Periode: item.period,
    });
  });

  return Array.from(grouped.entries())
    .map(([name, data]) => ({
      name,
      data: data.sort((a, b) => a.Periode.localeCompare(b.Periode)),
    }))
    .sort((a, b) => a.name.localeCompare(b.name, "id"));
};

const getUniquePeriods = (records, type) => {
  return [
    ...new Set(
      records.filter((item) => item.type === type).map((item) => item.period),
    ),
  ].sort();
};

const forecastModel = {
  async getAll({ search = "" } = {}) {
    const records = await loadForecastData();

    const filteredRecords = search
      ? records.filter((item) =>
          item.productName.toLowerCase().includes(search.toLowerCase()),
        )
      : records;

    const products = groupByProduct(filteredRecords);

    const actualPeriods = getUniquePeriods(filteredRecords, "Aktual");

    const forecastPeriods = getUniquePeriods(filteredRecords, "Prediksi");

    return {
      summary: {
        totalProducts: products.length,
        actualMonths: actualPeriods.length,
        forecastMonths: forecastPeriods.length,
        lastActualPeriod: actualPeriods[actualPeriods.length - 1] || null,
        forecastStart: forecastPeriods[0] || null,
        forecastEnd: forecastPeriods[forecastPeriods.length - 1] || null,
      },
      products,
    };
  },

  async getByProduct(productName) {
    const records = await loadForecastData();

    const product = groupByProduct(records).find(
      (item) => item.name.toLowerCase() === productName.toLowerCase(),
    );

    return product || null;
  },
};

export default forecastModel;
