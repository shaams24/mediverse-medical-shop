"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const medicineController_1 = require("../controllers/medicineController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = (0, express_1.Router)();
// Public routes
router.get("/", medicineController_1.getMedicines);
router.get("/:id", medicineController_1.getMedicineById);
router.get("/categories/list", medicineController_1.getCategories);
// Protected routes (Admin - can add admin check middleware later)
router.post("/ai-generate/category", authMiddleware_1.protect, medicineController_1.generateMedicinesByCategory);
router.post("/ai-generate/categories", authMiddleware_1.protect, medicineController_1.generateMedicinesByCategories);
exports.default = router;
