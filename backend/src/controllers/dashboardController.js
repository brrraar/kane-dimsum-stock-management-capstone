import dashboardModel from "../models/dashboardModel.js";

const dashboardController = {
  async getDashboard(req, res) {
    try {
      const [summary, inventoryStatus, dailyMovement] = await Promise.all([
        dashboardModel.getSummary(),
        dashboardModel.getInventoryStatus(),
        dashboardModel.getDailyMovement(),
      ]);

      return res.status(200).json({
        success: true,
        message: "Data dashboard berhasil diambil.",
        data: {
          summary,
          inventoryStatus,
          dailyMovement,
        },
      });
    } catch (error) {
      console.error("Dashboard Error:", error);

      return res.status(500).json({
        success: false,
        message: "Gagal mengambil data dashboard.",
      });
    }
  },
};

export default dashboardController;
