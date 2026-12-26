import { Router } from "express";
import { allowRoles, approvedSeller, protect } from "../middleware/auth.js";
import { allProduct, allProductBySeller, allProductForAdmin, createProduct, productDetials } from "../controllers/product.js";

const router = Router();


router.post("/create", protect, allowRoles("seller"), approvedSeller, createProduct)
router.get("/allProduct", allProduct)
router.get("/allProductBySeller", protect, allowRoles("seller"), approvedSeller, allProductBySeller)
router.get("/allProductForAdmin", protect, allowRoles("admin"), allProductForAdmin)

router.get("/productDetails/:id", productDetials)

export default router;