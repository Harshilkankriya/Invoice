import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import invoiceRoutes from "./routes/invoices";
import transactionRoutes from "./routes/transactions";
import dashboardRoutes from "./routes/dashboard";
import { errorHandler } from "./middleware/errorHandler";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const MONGODB_URI =
    process.env.MONGODB_URI || "mongodb://localhost:27017/invoice_db";

// ─── Middleware ────────────────────────────────────────────────────
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

// ─── Routes ───────────────────────────────────────────────────────
app.use("/api/invoices", invoiceRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/dashboard", dashboardRoutes);

// ─── Health Check ─────────────────────────────────────────────────
app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ─── Error Handler ────────────────────────────────────────────────
app.use(errorHandler);

// ─── Connect to MongoDB & Start Server ────────────────────────────
mongoose
    .connect(MONGODB_URI)
    .then(() => {
        console.log("📦 Connected to MongoDB");
        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
            console.log(`📋 API: http://localhost:${PORT}/api/invoices`);
        });
    })
    .catch((err: Error) => {
        console.error("❌ MongoDB connection failed:", err.message);
        process.exit(1);
    });

export default app;
