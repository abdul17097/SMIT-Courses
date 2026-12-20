import { Router } from "express";
import { allowRoles, approvedSeller, protect } from "../middleware/auth.js";
import { createProduct } from "../controllers/product.js";

const router = Router();


router.post("/create", protect, allowRoles("seller"), approvedSeller, createProduct)


export default router;