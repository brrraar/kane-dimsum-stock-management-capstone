import db from "../config/database.js";

const dashboardModel = {
  async getSummary() {
    const sql = `
      SELECT
        COUNT(*) AS total_materials,

        SUM(
          CASE
            WHEN COALESCE(stock.current_stock, 0) = 0
            THEN 1 ELSE 0
          END
        ) AS out_of_stock,

        SUM(
          CASE
            WHEN COALESCE(stock.current_stock, 0) > 0
              AND COALESCE(stock.current_stock, 0) <= m.minimum_stock
            THEN 1 ELSE 0
          END
        ) AS low_stock

      FROM materials m

      LEFT JOIN (
        SELECT
          material_id,
          SUM(
            CASE
              WHEN expiry_date IS NULL OR expiry_date >= CURDATE()
              THEN remaining_quantity
              ELSE 0
            END
          ) AS current_stock
        FROM stock_batches
        WHERE remaining_quantity > 0
        GROUP BY material_id
      ) stock ON stock.material_id = m.id

      WHERE m.is_active = TRUE
    `;

    const [materialRows] = await db.execute(sql);

    const transactionSql = `
      SELECT COUNT(*) AS total_transactions
      FROM stock_transactions
      WHERE transaction_date >= DATE_FORMAT(CURDATE(), '%Y-%m-01')
        AND transaction_date < DATE_ADD(
          DATE_FORMAT(CURDATE(), '%Y-%m-01'),
          INTERVAL 1 MONTH
        )
    `;

    const [transactionRows] = await db.execute(transactionSql);

    return {
      totalMaterials: Number(materialRows[0].total_materials || 0),
      lowStock: Number(materialRows[0].low_stock || 0),
      outOfStock: Number(materialRows[0].out_of_stock || 0),
      totalTransactions: Number(transactionRows[0].total_transactions || 0),
    };
  },

  async getInventoryStatus() {
    const sql = `
      SELECT
        COUNT(*) AS total,
        SUM(
          CASE
            WHEN COALESCE(stock.current_stock, 0) = 0
            THEN 1 ELSE 0
          END
        ) AS out_of_stock,
        SUM(
          CASE
            WHEN COALESCE(stock.current_stock, 0) > 0
              AND COALESCE(stock.current_stock, 0) <= m.minimum_stock
            THEN 1 ELSE 0
          END
        ) AS low_stock,
        SUM(
          CASE
            WHEN COALESCE(stock.current_stock, 0) > m.minimum_stock
            THEN 1 ELSE 0
          END
        ) AS safe_stock

      FROM materials m

      LEFT JOIN (
        SELECT
          material_id,
          SUM(
            CASE
              WHEN expiry_date IS NULL OR expiry_date >= CURDATE()
              THEN remaining_quantity
              ELSE 0
            END
          ) AS current_stock
        FROM stock_batches
        WHERE remaining_quantity > 0
        GROUP BY material_id
      ) stock ON stock.material_id = m.id

      WHERE m.is_active = TRUE
    `;

    const [rows] = await db.execute(sql);

    return {
      total: Number(rows[0].total || 0),
      safe: Number(rows[0].safe_stock || 0),
      low: Number(rows[0].low_stock || 0),
      empty: Number(rows[0].out_of_stock || 0),
    };
  },

  async getDailyMovement() {
    const sql = `
      SELECT
        DATE_FORMAT(st.transaction_date, '%Y-%m-%d') AS date,

        SUM(
          CASE
            WHEN st.transaction_type = 'STOCK_IN'
            THEN std.quantity
            ELSE 0
          END
        ) AS incoming,

        SUM(
          CASE
            WHEN st.transaction_type = 'STOCK_OUT'
            THEN std.quantity
            ELSE 0
          END
        ) AS outgoing

      FROM stock_transactions st

      INNER JOIN stock_transaction_details std
        ON std.transaction_id = st.id

      WHERE st.transaction_date >= CURDATE() - INTERVAL 6 DAY
        AND st.transaction_date < CURDATE() + INTERVAL 1 DAY
        AND st.transaction_type IN ('STOCK_IN', 'STOCK_OUT')

      GROUP BY DATE(st.transaction_date)
      ORDER BY DATE(st.transaction_date) ASC
    `;

    const [rows] = await db.execute(sql);

    return rows.map((row) => ({
      date: row.date,
      incoming: Number(row.incoming || 0),
      outgoing: Number(row.outgoing || 0),
    }));
  },
};

export default dashboardModel;
