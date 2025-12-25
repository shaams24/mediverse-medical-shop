import { Router } from "express";
import { loginUser, registerUser } from "../controllers/authController";
import { body } from "express-validator";
import { validate } from "../middleware/validate";

const router = Router();

router.post(
  "/register",
  [
    body("name").notEmpty(),
    body("email").isEmail(),
    body("password").isLength({ min: 6 })
  ],
  validate,
  registerUser
);

router.post(
  "/login",
  [body("email").isEmail(), body("password").notEmpty()],
  validate,
  loginUser
);

export default router;
