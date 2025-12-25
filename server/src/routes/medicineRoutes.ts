import { Router } from "express";
import { 
  getMedicines, 
  getMedicineById,
  generateMedicinesByCategory,
  generateMedicinesByCategories,
  getCategories
} from "../controllers/medicineController";
import { protect } from "../middleware/authMiddleware";

const router = Router();

// Public routes
router.get("/", getMedicines);
router.get("/:id", getMedicineById);
router.get("/categories/list", getCategories);

// Protected routes (Admin - can add admin check middleware later)
router.post("/ai-generate/category", protect, generateMedicinesByCategory);
router.post("/ai-generate/categories", protect, generateMedicinesByCategories);

export default router;
