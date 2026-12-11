import express from "express";
import forecastController from "../controllers/forecastController.js";

const router = express.Router();

router.get("/", forecastController.getAll);
router.get("/:productName", forecastController.getByProduct);

export default router;
