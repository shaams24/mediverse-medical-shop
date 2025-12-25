import { Router } from "express";
import { protect } from "../middleware/authMiddleware";
import {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart
} from "../controllers/cartController";

const router = Router();

router.get("/", protect, getCart);
router.post("/", protect, addToCart);
router.put("/", protect, updateCartItem);
router.delete("/:medicineId", protect, removeFromCart);

export default router;
