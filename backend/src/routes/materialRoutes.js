import express from "express";
import materialController from "../controllers/materialController.js";
import uploadMaterial from "../middleware/uploadMaterial.js";

const router = express.Router();

router.get("/", materialController.getAllMaterials);
router.get("/:id", materialController.getMaterialById);

router.post(
  "/",
  uploadMaterial.single("image"),
  materialController.createMaterial,
);

router.put(
  "/:id",
  uploadMaterial.single("image"),
  materialController.updateMaterial,
);

router.patch("/:id/restore", materialController.restoreMaterial);
router.delete("/:id", materialController.deleteMaterial);
router.delete("/:id/permanent", materialController.deleteMaterialPermanently);

export default router;
