import express from "express";
import stockOutController from "../controllers/stockOutController.js";

const router = express.Router();

router.get("/", stockOutController.getAll);
router.get("/available-batches", stockOutController.getAvailableBatches);
router.get("/:id", stockOutController.getById);
router.post("/", stockOutController.create);

export default router;
