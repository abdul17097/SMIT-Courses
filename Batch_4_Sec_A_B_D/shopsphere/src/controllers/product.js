import { Product } from "../models/product.js";

export const createProduct = async (req, res) => {
    try {
        const { name, description, price, category, imageUrl, stock } = req.body;

        const findProduct = await Product.findOne({ name });

        if (findProduct) {
            return res.status(409).json({
                message: "This Product name already exist"
            })
        }

        const product = await Product.create({
            seller: req.user._id,
            name,
            description,
            price,
            category,
            imageUrl,
            stock,
        });

        res.status(201).json({
            message: "Product created",
            product,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
}

// /api/products?search=lamp&category=Decor&page=1
export const allProduct = async (req, res) => {
    try {
        const { search, category } = req.query;
        const page = Math.max(parseInt(req.query.page) || 1, 1);
        const limit = 10;

        const filter = { isActive: true };

        if (search) {
            filter.name = { $regex: escapeRegex(search), $options: "i" };
        }

        if (category) {
            filter.category = category;
        }

        const [result] = await Product.aggregate([
            { $match: filter },
            {
                $facet: {
                    products: [
                        { $sort: { createdAt: -1 } },
                        { $skip: (page - 1) * limit },
                        { $limit: limit },
                    ],
                    total: [{ $count: "count" }],
                },
            },
        ]);

        const total = result.total[0]?.count || 0;

        res.json({
            products: result.products,
            page,
            totalPages: Math.ceil(total / limit),
            total,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
}

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");