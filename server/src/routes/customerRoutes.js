import { Router } from "express";
import { body } from "express-validator";
import { runValidation } from "../middleware/validate.js";
import { protect } from "../middleware/auth.js";
import {
  createCustomer, getCustomers, getCustomer, updateCustomer, deleteCustomer
} from "../controllers/customerController.js";

const router = Router();
router.use(protect);

router.get("/", getCustomers);
router.post("/",
  body("name").notEmpty(),
  body("email").optional({ nullable: true }).isEmail().withMessage("Invalid email"),
  runValidation,
  createCustomer
);
router.get("/:id", getCustomer);
router.put("/:id", updateCustomer);
router.patch("/:id", updateCustomer);
router.delete("/:id", deleteCustomer);

export default router;
