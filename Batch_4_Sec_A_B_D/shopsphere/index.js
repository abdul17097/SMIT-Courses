import express from "express";
import cors from "cors";
import { config } from "dotenv";

import cookieParser from "cookie-parser";
config();
import { connectDb } from "./src/config/db.js";

connectDb();
const app = express();
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser()); // fills req.cookies

app.listen(3000, () => {
  console.log("http://localhost:3000");
});
