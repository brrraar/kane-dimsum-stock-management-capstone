
import pool from "../config/database.js";

const STOCK_OPNAME_LOCK = "kane_dimsum_stock_opname_code";
const ADJUSTMENT_LOCK = "kane_dimsum_adjustment_code";

const StockOpname = {
  async findAll({ search = "", dateFrom = "", dateTo = "" } = {}) {
    const keyword = `%${search}%`;

    const conditions = [
      `(
        so.opname_code LIKE ?
        OR so.notes LIKE ?
        OR u.name LIKE ?
        OR m.material_code LIKE ?
        OR m.name LIKE ?
      )`,
    ];

    const params = [
      keyword,
      keyword,
      keyword,
      keyword,
      keyword,
    ];

    if (dateFrom) {
      conditions.push("so.opname_date >= ?");
      params.push(dateFrom);
    }

    if (dateTo) {
      conditions.push("so.opname_date <= ?");
      params.push(dateTo);
    }

    const [rows] = await pool.query(
      `SELECT
        so.id,
        so.opname_code,
        DATE_FORMAT(so.opname_date, '%Y-%m-%d') AS opname_date,
        so.notes,
        so.status,
        so.user_id,
        so.officer_name,
        so.confirmed_at,
        so.created_at,
        u.name AS user_name,
        COUNT(DISTINCT sod.id) AS total_materials,
        SUM(CASE WHEN sod.difference_quantity = 0 THEN 1 ELSE 0 END) AS matched_items,
        SUM(CASE WHEN sod.difference_quantity != 0 THEN 1 ELSE 0 END) AS different_items
      FROM stock_opnames so
      LEFT JOIN users u ON u.id = so.user_id
      LEFT JOIN stock_opname_details sod ON sod.opname_id = so.id
      LEFT JOIN materials m ON m.id = sod.material_id
      WHERE ${conditions.join(" AND ")}
      GROUP BY so.id
      ORDER BY so.created_at DESC, so.id DESC`,
      params,
    );

    return rows;
  },

  async findAvailableBatches(opnameId) {
    const [[opname]] = await pool.query(
      `SELECT id, opname_date, status
       FROM stock_opnames
       WHERE id = ?
       LIMIT 1`,
      [opnameId],
    );

    if (!opname) {
      throw new Error("Data stok opname tidak ditemukan.");
    }

    const [rows] = await pool.query(
      `SELECT
        sod.material_id,
        m.material_code,
        m.name AS material_name,
        sod.unit,
        sb.id AS batch_id,
        sb.batch_code,
        sb.batch_date,
        sb.expiry_date,
        sb.remaining_quantity
      FROM stock_opname_details sod
      INNER JOIN materials m ON m.id = sod.material_id
      INNER JOIN stock_batches sb ON sb.material_id = sod.material_id
      WHERE sod.opname_id = ?
        AND sb.remaining_quantity > 0
        AND sb.batch_date <= ?
        AND (sb.expiry_date IS NULL OR sb.expiry_date >= ?)
      ORDER BY sod.material_id, sb.batch_date ASC, sb.id ASC`,
      [opnameId, opname.opname_date, opname.opname_date],
    );

    return rows;
  },

  async syncDraft(connection, id) {
    const [[opname]] = await connection.query(
      `SELECT id, opname_date, status
       FROM stock_opnames
       WHERE id = ?
       LIMIT 1
       FOR UPDATE`,
      [id],
    );

    if (!opname) {
      throw new Error("Data stok opname tidak ditemukan.");
    }

    if (opname.status !== "DRAFT") {
      return;
    }

    await connection.query(
      `UPDATE stock_opname_details sod
       INNER JOIN stock_opnames so ON so.id = sod.opname_id
       SET
         sod.system_quantity = (
           SELECT COALESCE(SUM(sb.remaining_quantity), 0)
           FROM stock_batches sb
           WHERE sb.material_id = sod.material_id
             AND sb.batch_date <= so.opname_date
             AND (
               sb.expiry_date IS NULL
               OR sb.expiry_date >= so.opname_date
             )
         ),
         sod.difference_quantity = CASE
           WHEN sod.physical_quantity IS NULL THEN NULL
           ELSE sod.physical_quantity - (
             SELECT COALESCE(SUM(sb.remaining_quantity), 0)
             FROM stock_batches sb
             WHERE sb.material_id = sod.material_id
               AND sb.batch_date <= so.opname_date
               AND (
                 sb.expiry_date IS NULL
                 OR sb.expiry_date >= so.opname_date
               )
           )
         END
       WHERE sod.opname_id = ?`,
      [id],
    );
  },

  async findById(id) {
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      await this.syncDraft(connection, id);

      const [[opname]] = await connection.query(
        `SELECT
          so.id,
          so.opname_code,
          DATE_FORMAT(so.opname_date, '%Y-%m-%d') AS opname_date,
          so.notes,
          so.status,
          so.user_id,
          so.officer_name,
          so.adjustment_transaction_id,
          so.confirmed_at,
          so.created_at,
          u.name AS user_name
        FROM stock_opnames so
        LEFT JOIN users u ON u.id = so.user_id
        WHERE so.id = ?
        LIMIT 1`,
        [id],
      );

      const [items] = await connection.query(
        `SELECT
          sod.id,
          sod.material_id,
          m.material_code,
          m.name AS material_name,
          sod.system_quantity,
          sod.physical_quantity,
          sod.difference_quantity,
          sod.unit,
          sod.notes
        FROM stock_opname_details sod
        INNER JOIN materials m ON m.id = sod.material_id
        WHERE sod.opname_id = ?
        ORDER BY m.material_code ASC`,
        [id],
      );

      await connection.commit();

      return {
        ...opname,
        items,
      };
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  },

  async create({ date, notes = null, userId, materialIds }) {
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      const [materials] = await connection.query(
        `SELECT
          m.id,
          m.material_code,
          m.name,
          m.unit,
          COALESCE(
            (
              SELECT SUM(sb.remaining_quantity)
              FROM stock_batches sb
              WHERE sb.material_id = m.id
                AND sb.batch_date <= ?
                AND (
                  sb.expiry_date IS NULL
                  OR sb.expiry_date >= ?
                )
            ),
            0
          ) AS system_quantity
        FROM materials m
        WHERE m.id IN (?)
          AND m.is_active = 1
          AND m.deleted_at IS NULL
        ORDER BY m.id ASC
        FOR UPDATE`,
        [date, date, materialIds],
      );

      if (materials.length !== materialIds.length) {
        throw new Error(
          "Sebagian bahan baku tidak ditemukan atau tidak aktif.",
        );
      }

      const [[lockResult]] = await connection.query(
        "SELECT GET_LOCK(?, 10) AS acquired",
        [STOCK_OPNAME_LOCK],
      );

      if (lockResult.acquired !== 1) {
        throw new Error("Gagal membuat kode stok opname.");
      }

      const [[codeResult]] = await connection.query(
        `SELECT COALESCE(
          MAX(CAST(SUBSTRING(opname_code, 4) AS UNSIGNED)), 0
        ) + 1 AS next_number
        FROM stock_opnames
        WHERE opname_code LIKE 'OPN%'`,
      );

      const opnameCode =
        `OPN${String(codeResult.next_number).padStart(3, "0")}`;

      const [opnameResult] = await connection.query(
        `INSERT INTO stock_opnames
          (opname_code, opname_date, notes, status, user_id)
         VALUES (?, ?, ?, 'DRAFT', ?)`,
        [opnameCode, date, notes, userId],
      );

      const opnameId = opnameResult.insertId;

      for (const material of materials) {
        await connection.query(
          `INSERT INTO stock_opname_details
            (
              opname_id,
              material_id,
              system_quantity,
              physical_quantity,
              difference_quantity,
              unit
            )
           VALUES (?, ?, ?, NULL, NULL, ?)`,
          [
            opnameId,
            material.id,
            Number(material.system_quantity),
            material.unit,
          ],
        );
      }

      await connection.commit();

      return {
        id: opnameId,
        opname_code: opnameCode,
        opname_date: date,
        status: "DRAFT",
        items: materials,
      };
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      await connection
        .query("SELECT RELEASE_LOCK(?)", [STOCK_OPNAME_LOCK])
        .catch(() => {});
      connection.release();
    }
  },

  async updateDetails(id, items) {
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      await this.syncDraft(connection, id);

      const [details] = await connection.query(
        `SELECT id, material_id, system_quantity
         FROM stock_opname_details
         WHERE opname_id = ?
         FOR UPDATE`,
        [id],
      );

      if (details.length !== items.length) {
        throw new Error("Jumlah bahan baku tidak sesuai dengan data opname.");
      }

      const submittedIds = items.map((item) => Number(item.materialId));
      const storedIds = details.map((item) => Number(item.material_id));

      if (
        submittedIds.some((materialId) => !storedIds.includes(materialId)) ||
        new Set(submittedIds).size !== submittedIds.length
      ) {
        throw new Error("Data bahan baku tidak valid.");
      }

      for (const item of items) {
        const material = details.find(
          (detail) => Number(detail.material_id) === Number(item.materialId),
        );

        const physicalQuantity = Number(item.physicalQuantity);

        if (
          !Number.isFinite(physicalQuantity) ||
          physicalQuantity < 0 ||
          !/^\d+(\.\d{1,3})?$/.test(String(item.physicalQuantity))
        ) {
          throw new Error(
            "Stok fisik tidak valid. Maksimal 3 angka desimal.",
          );
        }

        const difference =
          physicalQuantity - Number(material.system_quantity);

        await connection.query(
          `UPDATE stock_opname_details
           SET
             physical_quantity = ?,
             difference_quantity = ?,
             notes = ?
           WHERE opname_id = ?
             AND material_id = ?`,
          [
            physicalQuantity.toFixed(3),
            difference.toFixed(3),
            item.notes?.trim() || null,
            id,
            item.materialId,
          ],
        );
      }

      await connection.commit();

      return true;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  },

  async cancel(id) {
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      const [[opname]] = await connection.query(
        `SELECT id, status
         FROM stock_opnames
         WHERE id = ?
         LIMIT 1
         FOR UPDATE`,
        [id],
      );

      if (!opname) {
        throw new Error("Data stok opname tidak ditemukan.");
      }

      if (opname.status !== "DRAFT") {
        throw new Error(
          "Hanya stok opname yang sedang berlangsung yang dapat dibatalkan.",
        );
      }

      await connection.query(
        `UPDATE stock_opnames
         SET status = 'CANCELLED'
         WHERE id = ?`,
        [id],
      );

      await connection.commit();

      return true;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  },

  async confirm(id, userId, { employeeName, batchAllocations }) {
    const connection = await pool.getConnection();
  
    try {
      await connection.beginTransaction();
  
      const [[opname]] = await connection.query(
        `SELECT
          id,
          opname_code,
          opname_date,
          status,
          user_id
        FROM stock_opnames
        WHERE id = ?
        LIMIT 1
        FOR UPDATE`,
        [id],
      );
  
      if (!opname) {
        throw new Error("Data stok opname tidak ditemukan.");
      }
  
      if (opname.status !== "DRAFT") {
        throw new Error("Stok opname sudah pernah dikonfirmasi.");
      }

      await this.syncDraft(connection, id);
  
      const [items] = await connection.query(
        `SELECT
          sod.material_id,
          sod.system_quantity,
          sod.physical_quantity,
          sod.difference_quantity,
          sod.unit,
          m.name AS material_name
        FROM stock_opname_details sod
        INNER JOIN materials m ON m.id = sod.material_id
        WHERE sod.opname_id = ?
        ORDER BY sod.material_id ASC
        FOR UPDATE`,
        [id],
      );
  
      if (
        items.length === 0 ||
        items.some((item) => item.physical_quantity === null)
      ) {
        throw new Error("Semua stok fisik bahan baku wajib diisi.");
      }
  
      const adjustmentItems = items.filter(
        (item) => Number(item.difference_quantity) !== 0,
      );
  
      let adjustmentTransactionId = null;
      let adjustmentCode = null;
  
      if (adjustmentItems.length > 0) {
        const [[lockResult]] = await connection.query(
          "SELECT GET_LOCK(?, 10) AS acquired",
          [ADJUSTMENT_LOCK],
        );
  
        if (lockResult.acquired !== 1) {
          throw new Error("Gagal membuat kode penyesuaian stok.");
        }
  
        const [[codeResult]] = await connection.query(
          `SELECT COALESCE(MAX(CAST(SUBSTRING(transaction_code, 4) AS UNSIGNED)), 0) + 1 AS next_number
          FROM stock_transactions
          WHERE transaction_code LIKE 'ADJ%'`,
        );
  
        adjustmentCode = `ADJ${String(codeResult.next_number).padStart(3, "0")}`;
  
        const [transactionResult] = await connection.query(
          `INSERT INTO stock_transactions
            (transaction_code, transaction_type, transaction_date, transaction_time, notes, user_id)
          VALUES (?, 'ADJUSTMENT', ?, CURRENT_TIME(), ?, ?)`,
          [
            adjustmentCode,
            opname.opname_date,
            `Penyesuaian hasil stok opname ${opname.opname_code}`,
            userId,
          ],
        );
  
        adjustmentTransactionId = transactionResult.insertId;
      }
  
      for (const item of adjustmentItems) {
        const difference = Number(item.difference_quantity);
  
        if (difference > 0) {
          const [batchResult] = await connection.query(
            `INSERT INTO stock_batches
              (material_id, source_transaction_id, batch_date, expiry_date, initial_quantity, remaining_quantity)
            VALUES (?, ?, ?, NULL, ?, ?)`,
            [
              item.material_id,
              adjustmentTransactionId,
              opname.opname_date,
              difference.toFixed(3),
              difference.toFixed(3),
            ],
          );
  
          await connection.query(
            `INSERT INTO stock_transaction_details
              (transaction_id, material_id, batch_id, quantity, unit, notes)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
              adjustmentTransactionId,
              item.material_id,
              batchResult.insertId,
              difference.toFixed(3),
              item.unit,
              `Penyesuaian stok lebih dari opname ${opname.opname_code}`,
            ],
          );
        } else {
          const remainingRequired = Math.abs(difference);
  
          const allocation = batchAllocations.find(
            (entry) => Number(entry.materialId) === Number(item.material_id),
          );
  
          if (
            !allocation ||
            !Array.isArray(allocation.batches) ||
            allocation.batches.length === 0
          ) {
            throw new Error(
              `Pilih batch untuk penyesuaian ${item.material_name}.`,
            );
          }
  
          const selectedBatchIds = allocation.batches.map((batch) =>
            Number(batch.batchId),
          );
  
          if (
            selectedBatchIds.some(
              (batchId) => !Number.isSafeInteger(batchId) || batchId <= 0,
            ) ||
            new Set(selectedBatchIds).size !== selectedBatchIds.length
          ) {
            throw new Error(`Pilihan batch ${item.material_name} tidak valid.`);
          }
  
          const [selectedBatches] = await connection.query(
            `SELECT id, remaining_quantity
     FROM stock_batches
     WHERE material_id = ?
       AND id IN (?)
       AND remaining_quantity > 0
       AND batch_date <= ?
       AND (expiry_date IS NULL OR expiry_date >= ?)
     ORDER BY batch_date ASC, id ASC
     FOR UPDATE`,
            [
              item.material_id,
              selectedBatchIds,
              opname.opname_date,
              opname.opname_date,
            ],
          );
  
          if (selectedBatches.length !== selectedBatchIds.length) {
            throw new Error(
              `Ada batch ${item.material_name} yang tidak tersedia atau sudah kedaluwarsa.`,
            );
          }
  
          let totalAllocation = 0;
  
          for (const selected of allocation.batches) {
            const quantity = Number(selected.quantity);
  
            if (
              !Number.isFinite(quantity) ||
              quantity <= 0 ||
              !/^\d+(\.\d{1,3})?$/.test(String(selected.quantity))
            ) {
              throw new Error(
                `Jumlah pengurangan batch ${item.material_name} tidak valid.`,
              );
            }
  
            const batch = selectedBatches.find(
              (entry) => Number(entry.id) === Number(selected.batchId),
            );
  
            if (!batch || quantity > Number(batch.remaining_quantity)) {
              throw new Error(
                `Jumlah pengurangan melebihi stok batch ${item.material_name}.`,
              );
            }
  
            totalAllocation += quantity;
          }
  
          if (Math.abs(totalAllocation - remainingRequired) > 0.0001) {
            throw new Error(
              `Total pengurangan batch ${item.material_name} harus sama dengan selisih stok.`,
            );
          }
  
          for (const selected of allocation.batches) {
            const quantity = Number(selected.quantity);
            const batchId = Number(selected.batchId);
  
            await connection.query(
              `UPDATE stock_batches
       SET remaining_quantity = remaining_quantity - ?
       WHERE id = ? AND remaining_quantity >= ?`,
              [quantity.toFixed(3), batchId, quantity.toFixed(3)],
            );
  
            await connection.query(
              `INSERT INTO stock_transaction_details
       (transaction_id, material_id, batch_id, quantity, unit, notes)
       VALUES (?, ?, ?, ?, ?, ?)`,
              [
                adjustmentTransactionId,
                item.material_id,
                batchId,
                quantity.toFixed(3),
                item.unit,
                `Penyesuaian stok kurang dari opname ${opname.opname_code}`,
              ],
            );
          }
        }
      }
  
   await connection.query(
     `UPDATE stock_opnames
   SET status = 'CONFIRMED',
       officer_name = ?,
       adjustment_transaction_id = ?,
       confirmed_at = CURRENT_TIMESTAMP
   WHERE id = ?`,
     [employeeName, adjustmentTransactionId, id],
   );
  
      await connection.commit();
  
      return {
        id: Number(id),
        opname_code: opname.opname_code,
        status: "CONFIRMED",
        adjustment_transaction_id: adjustmentTransactionId,
        adjustment_code: adjustmentCode,
      };
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      await connection
        .query("SELECT RELEASE_LOCK(?)", [ADJUSTMENT_LOCK])
        .catch(() => {});
      connection.release();
    }
  },
};

export default StockOpname;

