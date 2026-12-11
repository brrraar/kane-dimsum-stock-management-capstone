import express from "express";
import stockInController from "../controllers/stockInController.js";

const router = express.Router();

router.get("/", stockInController.getAll);
router.post("/", stockInController.create);

export default router;
