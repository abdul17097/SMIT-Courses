import { Router } from "express";
import { allowRoles, protect } from "../middleware/auth.js";
import { approvedSeller } from "../controllers/user.js";

const router = Router();



router.patch("/approve-seller/:id", protect, allowRoles("admin"), approvedSeller);

export default router