import express from "express";
import cors from "cors";
import { config } from "dotenv";
import authRoutes from "./src/routes/auth.js"
import productRoutes from "./src/routes/product.js"
import userRoutes from "./src/routes/user.js"
import orderRoutes from "./src/routes/order.js"

import cookieParser from "cookie-parser";
config();
import { connectDb } from "./src/config/db.js";

connectDb();
const app = express();
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser()); // fills req.cookies




app.use("/auth", authRoutes)
app.use("/product", productRoutes)
app.use("/user", userRoutes)
app.use("/order", orderRoutes)
app.listen(3000, () => {
  console.log("http://localhost:3000");
});
