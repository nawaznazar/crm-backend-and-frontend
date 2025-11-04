import { Router } from "express";
import { body } from "express-validator";
import { runValidation } from "../middleware/validate.js";
import { register, login } from "../controllers/authController.js";

const router = Router();

router.post("/register",
  body("name").notEmpty(),
  body("email").isEmail(),
  body("password").isLength({ min: 6 }),
  runValidation,
  register
);

router.post("/login",
  body("email").isEmail(),
  body("password").notEmpty(),
  runValidation,
  login
);

export default router;
