import { Router } from "express";
import { protect } from "../middleware/authMiddleware";
import { createOrder, getMyOrders } from "../controllers/orderController";

const router = Router();

router.post("/", protect, createOrder);
router.get("/mine", protect, getMyOrders);

export default router;
