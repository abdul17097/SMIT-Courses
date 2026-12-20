import { User } from "../models/user.js";

export const approvedSeller = async (req, res) => {
    try {
        const { id } = req.params;

        const seller = await User.findById(id);

        if (!seller || seller.role !== "seller") {
            return res.status(404).json({ message: "Seller not found" });
        }

        if (seller.isApproved) {
            return res.status(409).json({ message: "Seller is already approved" });
        }

        seller.isApproved = true;
        await seller.save();

        res.json({
            message: "Seller approved",
            seller: { id: seller._id, name: seller.name, email: seller.email, isApproved: seller.isApproved },
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
}
