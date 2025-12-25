import { Router } from "express";
import multer from "multer";
import path from "path";
import { protect } from "../middleware/authMiddleware";

const router = Router();

const storage = multer.diskStorage({
  destination(_req, _file, cb) {
    cb(null, path.join(__dirname, "..", "uploads"));
  },
  filename(_req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ storage });

router.post("/prescription", protect, upload.single("prescription"), (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });
  const url = `/uploads/${req.file.filename}`;
  res.status(201).json({ url });
});

export default router;
