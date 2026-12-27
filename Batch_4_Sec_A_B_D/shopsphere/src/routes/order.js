import { Router } from "express";
import { allowRoles, approvedSeller, protect } from "../middleware/auth.js";
import { myOrders, newOrder, sellerOrders } from "../controllers/order.js";


const router = Router();



router.post("/newOrder", protect, newOrder);
router.get("/my", protect, myOrders);
router.get("/sellerOrders", protect, allowRoles("seller"), approvedSeller, sellerOrders);


export default router;