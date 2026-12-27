import mongoose from "mongoose";
import { Product } from "../models/product.js";
import Checkout from "../models/checkout.js";
import Order from "../models/order.js";

const STATUS_FLOW = {
    pending: ["shipped", "cancelled"],
    shipped: ["delivered"],
    delivered: [],
    cancelled: [],
};

const restoreStock = (items) => Promise.all(
    items.map((item) => Product.updateOne(
        { _id: item.product },
        { $inc: { stock: item.quantity } }
    ))
);

const deriveCheckoutStatus = (subOrders) => {
    const statuses = subOrders.map((order) => order.status);
    if (statuses.every((s) => s === "delivered")) return "delivered";
    if (statuses.every((s) => s === "cancelled")) return "cancelled";
    if (statuses.some((s) => s === "delivered")) return "partially delivered";
    if (statuses.some((s) => s === "shipped")) return "shipped";
    return "pending";
};

export const newOrder = async (req, res) => {
    try {
        const { items, shippingAddress } = req.body;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ message: "Order must contain at least one item" });
        }

        const ids = items.map((item) => item.productId);

        if (!ids.every((id) => mongoose.isValidObjectId(id))) {
            return res.status(400).json({ message: "Invalid product id" });
        }

        if (new Set(ids).size !== ids.length) {
            return res.status(400).json({ message: "Each product can appear only once in an order" });
        }

        if (items.some((item) => !Number.isInteger(item.quantity) || item.quantity < 1)) {
            return res.status(400).json({ message: "Quantity must be a whole number of at least 1" });
        }

        const products = await Product.find({ _id: { $in: ids }, isActive: true });

        if (products.length !== ids.length) {
            return res.status(400).json({ message: "One or more products are unavailable" });
        }

        const groupsBySeller = new Map();
        const orderItems = [];
        let grandTotal = 0;

        for (const { productId, quantity } of items) {
            const product = products.find((p) => p._id.toString() === productId);

            if (product.stock < quantity) {
                return res.status(409).json({ message: `Not enough stock for ${product.name}` });
            }

            const item = {
                product: product._id,
                name: product.name,
                price: product.price,
                quantity,
            };
            orderItems.push(item);
            grandTotal += product.price * quantity;

            const sellerKey = product.seller.toString();
            if (!groupsBySeller.has(sellerKey)) {
                groupsBySeller.set(sellerKey, { seller: product.seller, items: [], totalAmount: 0 });
            }
            const group = groupsBySeller.get(sellerKey);
            group.items.push(item);
            group.totalAmount += product.price * quantity;
        }

        const reserved = [];

        for (const item of orderItems) {
            const result = await Product.updateOne(
                { _id: item.product, stock: { $gte: item.quantity } },
                { $inc: { stock: -item.quantity } }
            );

            if (result.matchedCount === 0) {
                await restoreStock(reserved);
                return res.status(409).json({ message: `Not enough stock for ${item.name}` });
            }

            reserved.push(item);
        }

        let checkout = null;
        const subOrders = [];

        try {
            checkout = await Checkout.create({
                buyer: req.user._id,
                shippingAddress,
                totalAmount: grandTotal,
            });

            for (const group of groupsBySeller.values()) {
                const order = await Order.create({
                    checkout: checkout._id,
                    buyer: req.user._id,
                    seller: group.seller,
                    items: group.items,
                    totalAmount: group.totalAmount,
                });
                subOrders.push(order);
            }

            res.status(201).json({
                message: "Order placed",
                checkout,
                orders: subOrders,
            });
        } catch (error) {
            await Order.deleteMany({ _id: { $in: subOrders.map((order) => order._id) } });
            if (checkout) await Checkout.deleteOne({ _id: checkout._id });
            await restoreStock(reserved);
            throw error;
        }
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
}

export const myOrders = async (req, res) => {
    try {
        const checkouts = await Checkout.find({ buyer: req.user._id })
            .sort({ createdAt: -1 })
            .lean();

        const subOrders = await Order.find({
            buyer: req.user._id,
            checkout: { $in: checkouts.map((checkout) => checkout._id) },
        })
            .populate("seller", "name storeName")
            .lean();

        const result = checkouts.map((checkout) => {
            const orders = subOrders.filter(
                (order) => order.checkout.toString() === checkout._id.toString()
            );
            return {
                ...checkout,
                status: deriveCheckoutStatus(orders),
                orders,
            };
        });

        res.json({ checkouts: result });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
}

export const sellerOrders = async (req, res) => {
    try {
        const orders = await Order.find({ seller: req.user._id })
            .sort({ createdAt: -1 })
            .populate("buyer", "name email")
            .populate("checkout", "shippingAddress")
            .lean();

        res.json({ orders });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
}

export const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, trackingNumber } = req.body;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(404).json({ message: "Order not found" });
        }

        const order = await Order.findOne({ _id: id, seller: req.user._id });

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        if (!STATUS_FLOW[order.status].includes(status)) {
            return res.status(400).json({
                message: `Cannot change status from ${order.status} to ${status}`,
            });
        }

        if (status === "cancelled") {
            await restoreStock(order.items);
        }

        order.status = status;
        if (trackingNumber) order.trackingNumber = trackingNumber;
        await order.save();

        res.json({ message: "Order updated", order });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
}
