import inventoryModel from "../models/inventoryModel.js";

const getStatus = (stock, minimumStock) => {
  if (stock <= 0) return "Habis";
  if (stock <= minimumStock) return "Menipis";
  return "Tersedia";
};

const formatDate = (date) => {
  if (!date) return null;

  const dateString =
    date instanceof Date
      ? date.toISOString().slice(0, 10)
      : String(date).slice(0, 10);

  const [year, month, day] = dateString.split("-").map(Number);

  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
};

const mapBatch = (batch) => {
  const expiryStatus = batch.expiry_status || "Tidak ditentukan";

  return {
    id: batch.id,
    batchCode: batch.batch_code,
    stockIn: formatDate(batch.batch_date),
    quantity: Number(batch.remaining_quantity || 0),
    initialQuantity: Number(batch.initial_quantity || 0),
    expiryDate: formatDate(batch.expiry_date),
    expiryStatus,
    daysRemaining:
      batch.days_remaining == null ? null : Number(batch.days_remaining),
    status: expiryStatus === "Kedaluwarsa" ? "Kedaluwarsa" : "Aman",
  };
};

const mapInventory = (item) => {
  const currentStock = Number(item.current_stock || 0);
  const minimumStock = Number(item.minimum_stock || 0);

  return {
    id: item.id,
    code: item.material_code,
    name: item.name,
    category: item.category,
    quantity: currentStock,
    expiredQuantity: Number(item.expired_stock || 0),
    unit: item.unit,
    minimumStock,
    status: getStatus(currentStock, minimumStock),
    image: item.image,
    batches: (item.batches || []).map(mapBatch),
  };
};

const inventoryController = {
  async getAll(req, res, next) {
    try {
      const { search = "" } = req.query;

      const inventory = await inventoryModel.findAll(search);

      return res.status(200).json({
        success: true,
        message: "Data persediaan berhasil diambil",
        data: inventory.map(mapInventory),
      });
    } catch (error) {
      next(error);
    }
  },

  async getById(req, res, next) {
    try {
      const { id } = req.params;

      if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        return res.status(400).json({
          success: false,
          message: "ID bahan baku tidak valid",
        });
      }

      const material = await inventoryModel.findById(Number(id));

      if (!material) {
        return res.status(404).json({
          success: false,
          message: "Data persediaan tidak ditemukan",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Detail persediaan berhasil diambil",
        data: mapInventory(material),
      });
    } catch (error) {
      next(error);
    }
  },
};

export default inventoryController;
