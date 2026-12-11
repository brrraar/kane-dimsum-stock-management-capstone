import express from "express";
import stockOpnameController from "../controllers/stockOpnameController.js";

const router = express.Router();

router.get("/", stockOpnameController.getAll);
router.get("/:id/available-batches", stockOpnameController.getAvailableBatches);
router.get("/:id", stockOpnameController.getById);

router.post("/", stockOpnameController.create);
router.put("/:id/details", stockOpnameController.updateDetails);
router.post("/:id/confirm", stockOpnameController.confirm);
router.delete("/:id", stockOpnameController.cancel);

export default router;
