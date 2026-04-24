// packages
import path from "path";
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";

// Utiles
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import ensureDummyData from "./data/seedDummyData.js";

dotenv.config();
const port = process.env.PORT || 5000;
process.env.JWT_SECRET = process.env.JWT_SECRET || "demo-jwt-secret";

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/api/users", userRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/orders", orderRoutes);

app.get("/api/config/paypal", (req, res) => {
  res.send({ clientId: process.env.PAYPAL_CLIENT_ID });
});

const __dirname = path.resolve();
app.use("/uploads", express.static(path.join(__dirname + "/uploads")));

const startServer = async () => {
  try {
    const { inMemoryFallback } = await connectDB();

    await ensureDummyData();

    const server = app.listen(port, () => {
      console.log(`Server running on port: ${port}`);
      if (inMemoryFallback) {
        console.log("Running with in-memory fallback data");
      }
    });

    server.on("error", (listenError) => {
      if (listenError.code === "EADDRINUSE") {
        console.error(`Port ${port} is already in use. Stop the other process and retry.`);
      } else {
        console.error(`Server listen error: ${listenError.message}`);
      }
      process.exit(1);
    });
  } catch (error) {
    console.error(`Failed to start server: ${error.message}`);
    process.exit(1);
  }
};

startServer();
