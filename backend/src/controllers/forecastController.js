import forecastModel from "../models/forecastModel.js";
import { panggilAI } from "../services/aiService.js";

const forecastController = {
  async getAI(req, res) {
    try {
      const data = await panggilAI("/forecast");
      return res.status(200).json({
        success: true,
        message: "Data prediksi AI berhasil diambil.",
        data,
      });
    } catch (error) {
      console.error("Forecast AI Error:", error);
      return res.status(502).json({
        success: false,
        message: "Layanan prediksi AI sedang tidak tersedia.",
      });
    }
  },
  async getAll(req, res, next) {
    try {
      const { search = "" } = req.query;

      const result = await forecastModel.getAll({
        search: String(search).trim(),
      });

      return res.status(200).json({
        success: true,
        message: "Data prediksi penjualan berhasil diambil.",
        data: result,
      });
    } catch (error) {
      console.error("Forecast Error:", error);

      return res.status(500).json({
        success: false,
        message: "Gagal mengambil data prediksi penjualan.",
      });
    }
  },

  async getByProduct(req, res, next) {
    try {
      const productName = decodeURIComponent(req.params.productName).trim();

      if (!productName) {
        return res.status(400).json({
          success: false,
          message: "Nama produk harus diisi.",
        });
      }

      const product = await forecastModel.getByProduct(productName);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Data prediksi produk tidak ditemukan.",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Data prediksi produk berhasil diambil.",
        data: product,
      });
    } catch (error) {
      console.error("Forecast Product Error:", error);

      return res.status(500).json({
        success: false,
        message: "Gagal mengambil data prediksi produk.",
      });
    }
  },
};

export default forecastController;
